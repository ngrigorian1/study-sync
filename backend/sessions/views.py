from django.db.models import Q, Count
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import StudySession, SessionMembership
from .serializers import SessionListSerializer, SessionCreateSerializer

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