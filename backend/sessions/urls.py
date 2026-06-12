from django.urls import path
from .views import SessionListView, SessionJoinView

urlpatterns = [
    path("<int:session_id>/join/", SessionJoinView.as_view(), name="session-join"),
    path("", SessionListView.as_view(), name="session-list"),
]