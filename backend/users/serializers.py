from django.contrib.auth.models import User
from rest_framework import serializers
from courses.models import UserCourse
from .models import Profile
from django.db.models import Avg
from reviews.models import Review
from sessions.utils import session_ended_q


class RegisterSerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=50)
    last_name = serializers.CharField(max_length=50)
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, max_length=128, write_only=True)

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return value.lower()


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)


class EnrolledCourseSerializer(serializers.Serializer):
    course_code = serializers.CharField(source="course.course_code")
    course_name = serializers.CharField(source="course.course_name")
    subject = serializers.CharField(source="course.subject")


class ProfileSerializer(serializers.ModelSerializer):
    user_id = serializers.IntegerField(source="user.id", read_only=True)
    first_name = serializers.CharField(source="user.first_name", read_only=True)
    last_name = serializers.CharField(source="user.last_name", read_only=True)
    enrolled_courses = serializers.SerializerMethodField()
    sessions_attended = serializers.SerializerMethodField()
    sessions_hosted = serializers.SerializerMethodField()
    avg_rating = serializers.SerializerMethodField()
    upcoming_sessions_count = serializers.SerializerMethodField()
    review_count = serializers.SerializerMethodField()
    date_joined = serializers.DateTimeField(source="user.date_joined", read_only=True)

    class Meta:
        model = Profile
        fields = [
            "user_id", "first_name", "last_name",
            "school", "major", "class_of", "bio", "availability", "date_joined", "avg_rating", "sessions_attended", "sessions_hosted",
            "enrolled_courses", "upcoming_sessions_count", "review_count",
        ]
        read_only_fields = ["user_id", "first_name", "last_name", "avg_rating", "sessions_attended", "sessions_hosted", "enrolled_courses", "upcoming_sessions_count", "review_count", "date_joined"]
        extra_kwargs = {
            "bio":          {"max_length": 500, "required": True, "allow_blank": False, "allow_null": False},
            "school":       {"required": True, "allow_blank": False, "allow_null": False},
            "major":        {"required": True, "allow_blank": False, "allow_null": False},
            "class_of":     {"required": True, "allow_null": False},
            "availability": {"required": True, "allow_blank": False, "allow_null": False},
        }

    def get_enrolled_courses(self, obj):
        qs = UserCourse.objects.filter(user=obj.user).select_related("course")
        return EnrolledCourseSerializer(qs, many=True).data

    def get_sessions_attended(self, obj):
        return obj.user.memberships.filter(session_ended_q("session")).count()

    def get_sessions_hosted(self, obj):
        return obj.user.hosted_sessions.count()

    def get_avg_rating(self, obj):
        result = Review.objects.filter(reviewee=obj.user).aggregate(avg=Avg("rating"))
        avg = result["avg"]
        return round(avg, 1) if avg is not None else None


    def validate_class_of(self, value):
        if value is not None and (value < 2000 or value > 2100):
            raise serializers.ValidationError("Enter a valid graduation year.")
        return value

    def get_upcoming_sessions_count(self, obj):
        return obj.user.memberships.exclude(session_ended_q("session")).count()

    def get_review_count(self, obj):
        return Review.objects.filter(reviewee=obj.user).count()