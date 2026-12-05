from rest_framework import serializers

from .models import BlogPost, ContactMessage, ContactRecipient, Document


class DocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields = ["key", "data", "updated_at"]
        read_only_fields = ["key", "updated_at"]

    def validate_data(self, value):
        if not isinstance(value, dict):
            raise serializers.ValidationError("Document data must be a JSON object.")
        return value


class BlogPostSerializer(serializers.ModelSerializer):
    # Views are counted by the website, never set by the admin editor.
    views = serializers.IntegerField(read_only=True)
    # "Hot" = the most-viewed published post (the most recent one if tied), with at least BlogPost.HOT_MIN_VIEWS.
    hot = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = ["slug", "title", "status", "excerpt", "category", "author", "date", "image", "content", "body", "views", "hot"]

    def get_hot(self, obj):
        return obj.status == BlogPost.Status.PUBLISHED and obj.slug == self.context.get("hot_slug")

    def to_representation(self, instance):
        data = super().to_representation(instance)
        # Same shape the website already uses: optional fields are left out when empty.
        for key in ("image", "content", "body"):
            if not data.get(key):
                data.pop(key, None)
        return data


class ContactRecipientSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactRecipient
        fields = ["id", "email", "name", "is_active"]

    def validate_email(self, value):
        return value.strip().lower()


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ["id", "name", "email", "address", "message", "created_at", "emailed_to", "email_error"]


class ContactSubmitSerializer(serializers.Serializer):
    """What the website's contact form sends."""

    name = serializers.CharField(max_length=100)
    email = serializers.EmailField()
    address = serializers.CharField(max_length=200, required=False, allow_blank=True, default="")
    message = serializers.CharField(max_length=5000)
