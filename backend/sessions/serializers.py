from rest_framework import serializers
from .models import StudySession, SessionMembership
from django.db.models import Count, Avg
from django.utils import timezone
from courses.models import Course
from reviews.models import Review

class SessionListSerializer(serializers.ModelSerializer):
    host_id = serializers.IntegerField(source="host.id")
    course = serializers.CharField(source="course.course_code")
    subject = serializers.CharField(source="course.subject")
    host_name = serializers.SerializerMethodField()
    date = serializers.DateField(source="session_date")
    start_time = serializers.TimeField(format="%H:%M")
    end_time = serializers.TimeField(format="%H:%M")
    current_members = serializers.IntegerField()
    is_full = serializers.SerializerMethodField()
    avg_member_rating = serializers.SerializerMethodField()
    user_has_joined = serializers.SerializerMethodField()

    class Meta: 
        model = StudySession 
        fields = [
            'id',
            'title',
            'course',
            'subject',
            'host_id',
            'host_name',
            'date',
            'start_time',
            'end_time',
            'location_type',
            'max_members',
            'current_members',
            'is_full',
            'avg_member_rating',
            'user_has_joined',
        ]

    def get_host_name(self, obj):
        first = obj.host.first_name
        last = obj.host.last_name
        if first and last:
            return f"{first} {last[0]}."
        return "User"

    def get_is_full(self, obj):
        return obj.current_members >= obj.max_members

    def get_avg_member_rating(self, obj):
        member_user_ids = SessionMembership.objects.filter(
            session=obj
        ).values_list("user_id", flat=True)
        avgs = []
        for user_id in member_user_ids:
            result = Review.objects.filter(reviewee_id=user_id).aggregate(avg=Avg("rating"))
            if result["avg"] is not None:
                avgs.append(result["avg"])
        if not avgs:
            return None
        return round(sum(avgs) / len(avgs), 1)

    def get_user_has_joined(self, obj):
        joined_ids = self.context.get('joined_ids', set())
        return obj.id in joined_ids


class SessionCreateSerializer(serializers.Serializer):
    title = serializers.CharField(max_length=200)
    course = serializers.CharField(max_length=10)
    course_name = serializers.CharField(max_length=200, required=False)
    subject = serializers.CharField(max_length=100, required=False)
    description = serializers.CharField(required=False, allow_blank=True)
    date = serializers.DateField()
    start_time = serializers.TimeField()
    end_time = serializers.TimeField()
    location_type = serializers.ChoiceField(choices=["in_person", "virtual"])
    location = serializers.CharField(max_length=300, required=False, allow_blank=True)
    virtual_link = serializers.URLField(required=False, allow_blank=True)
    max_members = serializers.IntegerField(min_value=2)

    def validate(self, data):
        date = data.get("date")
        start_time = data.get("start_time")
        end_time = data.get("end_time")
        location_type = data.get("location_type")
        location = data.get("location")
        virtual_link = data.get("virtual_link")

        if date and date < timezone.now().date():
            raise serializers.ValidationError({"date": "Session date cannot be in the past."})

        if start_time and end_time:
            if end_time <= start_time:
                raise serializers.ValidationError({"end_time": "End time must be after start time."})
            duration = (end_time.hour * 60 + end_time.minute) - (start_time.hour * 60 + start_time.minute)
            if duration > 480:
                raise serializers.ValidationError({"end_time": "Session cannot be longer than 8 hours."})

        if location_type == "in_person" and not location:
            raise serializers.ValidationError({"location": "Location is required for in-person sessions."})

        if location_type == "virtual" and not virtual_link:
            raise serializers.ValidationError({"virtual_link": "A virtual link is required for virtual sessions."})

        return data

    def create(self, validated_data):
        request = self.context["request"]

        course_code = validated_data["course"].strip().upper()
        course_name = validated_data.get("course_name", "").strip()
        subject = validated_data.get("subject", "").strip()

        try:
            course = Course.objects.get(course_code__iexact=course_code)
        except Course.DoesNotExist:
            if not course_name or not subject:
                raise serializers.ValidationError(
                    {"course": "Course not found. Provide course_name and subject to add it."}
                )
            course = Course.objects.create(
                course_code=course_code,
                course_name=course_name,
                subject=subject,
            )

        session = StudySession.objects.create(
            host=request.user,
            course=course,
            title=validated_data["title"],
            description=validated_data.get("description", ""),
            session_date=validated_data["date"],
            start_time=validated_data["start_time"],
            end_time=validated_data["end_time"],
            location_type=validated_data["location_type"],
            location=validated_data.get("location") or None,
            virtual_link=validated_data.get("virtual_link") or None,
            max_members=validated_data["max_members"],
        )

        SessionMembership.objects.create(user=request.user, session=session)

        session = (
            StudySession.objects
            .select_related("course", "host")
            .annotate(current_members=Count("memberships"))
            .get(id=session.id)
        )

        joined_ids = {session.id}
        return SessionListSerializer(session, context={"request": request, "joined_ids": joined_ids}).data

class SessionMemberSerializer(serializers.Serializer):
    user_id = serializers.IntegerField(source="user.id")
    name = serializers.SerializerMethodField()

    def get_name(self, membership):
        user = membership.user
        first = user.first_name
        last = user.last_name
        if first and last:
            return f"{first} {last[0]}."
        return "User"