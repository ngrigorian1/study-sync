from django.urls import path
from .views import RegisterView, LoginView, LogoutView, MeView, ProfileView, UserCoursesView 
from sessions.views import UserSessionsView


urlpatterns = [
    path("auth/register/", RegisterView.as_view(), name="register"),
    path("auth/login/", LoginView.as_view(), name="login"),
    path("auth/logout/", LogoutView.as_view(), name="logout"),
    path("auth/me/", MeView.as_view(), name="me"),
    path("users/<int:user_id>/profile/", ProfileView.as_view(), name="profile"),
    path("users/<int:user_id>/courses/", UserCoursesView.as_view(), name="user-courses"),
    path("users/<int:user_id>/courses/<str:course_code>/", UserCoursesView.as_view(), name="user-course-detail"),
    path("users/<int:user_id>/sessions/", UserSessionsView.as_view(), name="user-sessions"),
]