from django.urls import path
from .views import SessionListView, SessionJoinView, SessionMembersView

urlpatterns = [
    path("<int:session_id>/join/", SessionJoinView.as_view(), name="session-join"),
    path("<int:session_id>/members/", SessionMembersView.as_view(), name="session-members"),
    path("", SessionListView.as_view(), name="session-list"),
]