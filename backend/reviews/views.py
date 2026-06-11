from django.contrib.auth.models import User
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated

from .models import Review
from .serializers import ReviewSerializer, ReviewCreateSerializer


class UserReviewsView(APIView):

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated()]
        return [AllowAny()]

    def get(self, request, user_id):
        try:
            user = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)

        reviews = (
            Review.objects
            .filter(reviewee=user)
            .select_related("reviewer")
            .order_by("-created_at")
        )
        serializer = ReviewSerializer(reviews, many=True)
        return Response({"reviews": serializer.data})

    def post(self, request, user_id):
        try:
            reviewee = User.objects.get(id=user_id)
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)

        serializer = ReviewCreateSerializer(
            data=request.data,
            context={"request": request, "reviewee": reviewee},
        )
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        review = serializer.save()
        return Response(ReviewSerializer(review).data, status=status.HTTP_201_CREATED)