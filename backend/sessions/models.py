from django.db import models
from django.contrib.auth.models import User
from courses.models import Course

class StudySession(models.Model):
    LOCATION_TYPE_OPTIONS = [
        ('in_person', 'In Person'),
        ('virtual', 'Virtual'),
    ]
    host = models.ForeignKey(User, on_delete=models.CASCADE, related_name='hosted_sessions')
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='sessions')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    session_date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    location_type = models.CharField(max_length=20, choices=LOCATION_TYPE_OPTIONS)
    location = models.CharField(max_length=300, blank=True, null=True)
    virtual_link = models.URLField(blank=True, null=True)
    max_members = models.PositiveIntegerField()
    creation_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.course.course_code}"

class SessionMembership(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='memberships')
    session = models.ForeignKey(StudySession, on_delete=models.CASCADE, related_name="memberships")
    join_date = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'session')

    def __str__(self):
        return f"{self.user.username} - {self.session.title}"