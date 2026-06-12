from rest_framework import serializers
from .models import Review


def format_reviewer_name(user):
    first = user.first_name
    last = user.last_name
    if first and last:
        return f"{first} {last[0]}."
    return "User"


class ReviewSerializer(serializers.ModelSerializer):
    reviewer_name = serializers.SerializerMethodField()
    reviewer_id = serializers.IntegerField(source="reviewer.id", read_only=True)
    created_at = serializers.DateTimeField(format="%Y-%m-%d", read_only=True)

    class Meta:
        model = Review
        fields = ["id", "reviewer_name", "reviewer_id", "rating", "comment", "created_at"]

    def get_reviewer_name(self, obj):
        return format_reviewer_name(obj.reviewer)


class ReviewCreateSerializer(serializers.Serializer):
    rating = serializers.IntegerField(min_value=1, max_value=5)
    comment = serializers.CharField(required=True, allow_blank=False, max_length=500)

    def validate(self, data):
        request = self.context["request"]
        reviewee = self.context["reviewee"]

        if request.user == reviewee:
            raise serializers.ValidationError("You cannot review yourself.")

        if Review.objects.filter(reviewer=request.user, reviewee=reviewee).exists():
            raise serializers.ValidationError("You have already reviewed this user.")

        return data

    def create(self, validated_data):
        request = self.context["request"]
        reviewee = self.context["reviewee"]

        return Review.objects.create(
            reviewer=request.user,
            reviewee=reviewee,
            rating=validated_data["rating"],
            comment=validated_data["comment"],
        )