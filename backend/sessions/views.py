from django.db.models import Q, Count
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from .utils import session_has_ended, session_ended_q
import math

from .models import StudySession, SessionMembership
from .serializers import SessionListSerializer, SessionCreateSerializer, SessionMemberSerializer

class SessionListView(APIView):
    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated()]
        return [AllowAny()]

    def post(self, request):
        serializer = SessionCreateSerializer(data=request.data, context={"request": request})
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        session_data = serializer.save()
        return Response(session_data, status=status.HTTP_201_CREATED)

    def get(self, request):
        view = request.query_params.get("view", "all")

        #temporary
        if view == "recommended": 
            return Response(
                {"error": "Not implemented yet"},
                status = status.HTTP_400_BAD_REQUEST,
            )
        
        queryset = (
            StudySession.objects.select_related("course", "host").annotate(current_members=Count("memberships"))
        )

        # Default to upcoming sessions unless a specific date is requested
        date_filter = request.query_params.get("date")
        if date_filter:
            queryset = queryset.filter(session_date=date_filter)
        else:
            queryset = queryset.filter(session_date__gte=timezone.now().date())

        # filters
        subject = request.query_params.get("subject")
        if subject:
            queryset = queryset.filter(course__subject__icontains=subject)

        start_time = request.query_params.get("start_time")
        if start_time:
            queryset = queryset.filter(start_time__gte=start_time)

        location_type = request.query_params.get("location_type")
        if location_type:
            queryset = queryset.filter(location_type=location_type)
        
        search = request.query_params.get("search")
        if search:
            queryset = queryset.filter(
            Q(title__icontains=search) 
            | Q(course__course_code__icontains=search) 
            | Q(course__subject__icontains=search)
            | Q(course__course_name__icontains=search)
            | Q(description__icontains=search)
            )

        #sorting
        if view == "popular":            
            queryset = queryset.order_by("-current_members", "session_date", "start_time")
        else:
            queryset = queryset.order_by("session_date", "start_time")

        if request.user.is_authenticated:
            joined_ids = set(
                SessionMembership.objects
                .filter(user=request.user)
                .values_list("session_id", flat=True)
            )
        else:
            joined_ids = set()
        
        serializer = SessionListSerializer(
            queryset, 
            many=True, 
            context={"request": request, "joined_ids": joined_ids},
        )

        return Response({"sessions":serializer.data})

class SessionJoinView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, session_id):
        try:
            session = (
                StudySession.objects
                .select_related("course", "host")
                .annotate(current_members=Count("memberships"))
                .get(id=session_id)
            )
        except StudySession.DoesNotExist:
            return Response(
                {"error": "Session not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        if SessionMembership.objects.filter(user=request.user, session=session).exists():
            return Response(
                {"error": "You have already joined this session."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if session_has_ended(session):
            return Response(
                {"error": "This session has already ended."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if session.current_members >= session.max_members:
            return Response(
                {"error": "This session is full."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        
        SessionMembership.objects.create(user=request.user, session=session)

        session = (
            StudySession.objects
            .select_related("course", "host")
            .annotate(current_members=Count("memberships"))
            .get(id=session.id)
        )

        joined_ids = {session.id}
        session_data = SessionListSerializer(
            session,
            context={"request": request, "joined_ids": joined_ids},
        ).data

        return Response(
            {
                "message": "You joined this session successfully.",
                "session": session_data,
            },
            status=status.HTTP_200_OK,
        )

class UserSessionsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, user_id):
        if request.user.id != user_id:
            return Response(
                {"error": "You can only view your own sessions."},
                status=status.HTTP_403_FORBIDDEN,
            )

        tab = request.query_params.get("tab", "upcoming")
        if tab not in ("upcoming", "past", "hosted"):
            return Response(
                {"error": "Invalid tab. Must be upcoming, past, or hosted."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            page = max(1, int(request.query_params.get("page", 1)))
        except (TypeError, ValueError):
            page = 1

        try:
            page_size = min(50, max(1, int(request.query_params.get("page_size", 6))))
        except (TypeError, ValueError):
            page_size = 6

        base_qs = StudySession.objects.select_related("course", "host").annotate(
            current_members=Count("memberships")
        )

        if tab == "hosted":
            queryset = base_qs.filter(host=request.user).order_by(
                "-session_date", "-start_time"
            )
        elif tab == "upcoming":
            queryset = (
                base_qs.filter(memberships__user=request.user)
                .exclude(session_ended_q())
                .order_by("session_date", "start_time")
                .distinct()
            )
        else:  # past
            queryset = (
                base_qs.filter(memberships__user=request.user)
                .filter(session_ended_q())
                .order_by("-session_date", "-start_time")
                .distinct()
            )

        total_count = queryset.count()
        total_pages = math.ceil(total_count / page_size) if total_count else 1
        offset = (page - 1) * page_size
        page_qs = queryset[offset : offset + page_size]

        joined_ids = set(
            SessionMembership.objects.filter(user=request.user).values_list(
                "session_id", flat=True
            )
        )

        serializer = SessionListSerializer(
            page_qs,
            many=True,
            context={"request": request, "joined_ids": joined_ids},
        )

        return Response(
            {
                "sessions": serializer.data,
                "total_count": total_count,
                "page": page,
                "page_size": page_size,
                "total_pages": total_pages,
            }
        )

class SessionMembersView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, session_id):
        try:
            session = StudySession.objects.get(id=session_id)
        except StudySession.DoesNotExist:
            return Response(
                {"error": "Session not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        memberships = list(
            SessionMembership.objects
            .filter(session=session)
            .select_related("user")
        )
        memberships.sort(
            key=lambda m: (0 if m.user_id == session.host_id else 1, m.join_date),
        )

        serializer = SessionMemberSerializer(memberships, many=True)
        return Response({"members": serializer.data})