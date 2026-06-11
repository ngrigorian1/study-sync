from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    AVAILABILITY_CHOICES = [
        ("mornings",   "Mornings (7–11 AM)"),
        ("afternoons", "Afternoons (12–5 PM)"),
        ("evenings",   "Evenings (6–10 PM)"),
    ]

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    school = models.CharField(max_length=200, blank=True, null=True)
    major = models.CharField(max_length=200, blank=True, null=True)
    class_of = models.PositiveIntegerField(blank=True, null=True)
    bio = models.TextField(blank=True, null=True)
    availability = models.CharField(max_length=20, choices=AVAILABILITY_CHOICES, blank=True, null=True)

    def __str__(self):
        return f"{self.user.first_name} {self.user.last_name} (@{self.user.email})"