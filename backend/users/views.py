from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db import transaction
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token

from .models import Profile
from courses.models import Course, UserCourse
from .serializers import RegisterSerializer, LoginSerializer, ProfileSerializer, EnrolledCourseSerializer

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        with transaction.atomic():
            user = User.objects.create_user(
                username=data["email"],
                email=data["email"],
                password=data["password"],
                first_name=data["first_name"],
                last_name=data["last_name"],
            )
            Profile.objects.create(user=user)

        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            "token": token.key,
            "user": {
                "id": user.id,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "email": user.email,
            }
        }, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        data = serializer.validated_data
        user = authenticate(
            request,
            username=data["email"].lower(),
            password=data["password"],
        )
        if user is None:
            return Response(
                {"error": "Invalid email or password."},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        token, _ = Token.objects.get_or_create(user=user)
        return Response({
            "token": token.key,
            "user": {
                "id": user.id,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "email": user.email,
            }
        })


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.user.auth_token.delete()
        return Response({"message": "Logged out successfully."})


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({
            "id": user.id,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "email": user.email,
        })


class ProfileView(APIView):

    def get_permissions(self):
        if self.request.method == "PATCH":
            return [IsAuthenticated()]
        return [AllowAny()]

    def get(self, request, user_id):
        try:
            profile = Profile.objects.select_related("user").get(user__id=user_id)
        except Profile.DoesNotExist:
            return Response({"error": "Profile not found."}, status=status.HTTP_404_NOT_FOUND)

        serializer = ProfileSerializer(profile)
        return Response(serializer.data)

    def patch(self, request, user_id):
        if request.user.id != user_id:
            return Response(
                {"error": "You can only update your own profile."},
                status=status.HTTP_403_FORBIDDEN,
            )
        try:
            profile = Profile.objects.get(user__id=user_id)
        except Profile.DoesNotExist:
            return Response({"error": "Profile not found."}, status=status.HTTP_404_NOT_FOUND)

        serializer = ProfileSerializer(profile, data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        serializer.save()
        return Response(serializer.data)

class UserCoursesView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, user_id):
        if request.user.id != user_id:
            return Response({"error": "You can only modify your own courses."}, status=status.HTTP_403_FORBIDDEN)

        course_code = request.data.get("course_code", "").strip().upper()
        if not course_code:
            return Response({"error": "course_code is required."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            course = Course.objects.get(course_code__iexact=course_code)
        except Course.DoesNotExist:
            course_name = request.data.get("course_name", "").strip()
            subject = request.data.get("subject", "").strip()
            if not course_name or not subject:
                return Response(
                    {"error": "Course not found. Provide course_name and subject to add it."},
                    status=status.HTTP_404_NOT_FOUND,
                )
            course = Course.objects.create(
                course_code=course_code,
                course_name=course_name,
                subject=subject,
            )

        _, created = UserCourse.objects.get_or_create(user=request.user, course=course)
        if not created:
            return Response({"error": "You are already enrolled in this course."}, status=status.HTTP_400_BAD_REQUEST)

        enrolled = UserCourse.objects.filter(user=request.user).select_related("course")
        return Response({
            "message": "Course added successfully.",
            "enrolled_courses": EnrolledCourseSerializer(enrolled, many=True).data,
        }, status=status.HTTP_201_CREATED)

    def delete(self, request, user_id, course_code):
        if request.user.id != user_id:
            return Response({"error": "You can only modify your own courses."}, status=status.HTTP_403_FORBIDDEN)

        try:
            user_course = UserCourse.objects.get(user=request.user, course__course_code__iexact=course_code)
        except UserCourse.DoesNotExist:
            return Response({"error": "You are not enrolled in this course."}, status=status.HTTP_404_NOT_FOUND)

        user_course.delete()

        enrolled = UserCourse.objects.filter(user=request.user).select_related("course")
        return Response({
            "message": "Course removed successfully.",
            "enrolled_courses": EnrolledCourseSerializer(enrolled, many=True).data,
        })