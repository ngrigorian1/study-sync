from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

from .models import Course
from .serializers import CourseListSerializer


class CourseListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        courses = Course.objects.all().order_by("course_code")
        serializer = CourseListSerializer(courses, many=True)
        return Response({"courses": serializer.data})