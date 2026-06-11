from rest_framework import serializers
from .models import StudySession, SessionMembership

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
        # TODO: Implement this when we have ratings
        return None

    def get_user_has_joined(self, obj):
        joined_ids = self.context.get('joined_ids', set())
        return obj.id in joined_ids