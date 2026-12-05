import os
import secrets

from django.conf import settings
from django.contrib.auth import authenticate
from django.core.files.storage import FileSystemStorage
from django.db.models import F
from rest_framework import status, viewsets
from rest_framework.authtoken.models import Token
from rest_framework.decorators import action
from rest_framework.parsers import MultiPartParser
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

import logging

from django.utils import timezone
from rest_framework import mixins

from .emails import send_contact_notification
from .models import BlogPost, ContactMessage, ContactRecipient, Document
from .permissions import IsAdmin, ReadOnlyOrAdmin
from .serializers import (
    BlogPostSerializer,
    ContactMessageSerializer,
    ContactRecipientSerializer,
    ContactSubmitSerializer,
    DocumentSerializer,
)

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------- auth


class LoginView(APIView):
    """POST {email, password} -> {token, email}. Admin (staff) accounts only."""

    authentication_classes: list = []
    permission_classes: list = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "login"

    def post(self, request):
        email = str(request.data.get("email", "")).strip().lower()
        password = str(request.data.get("password", ""))
        user = authenticate(request, username=email, password=password)
        if user is None or not user.is_staff:
            return Response({"error": "Incorrect email or password."}, status=status.HTTP_401_UNAUTHORIZED)
        token, _ = Token.objects.get_or_create(user=user)
        return Response({"token": token.key, "email": user.email or user.username})


class LogoutView(APIView):
    permission_classes = [IsAdmin]

    def post(self, request):
        Token.objects.filter(user=request.user).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class MeView(APIView):
    permission_classes = [IsAdmin]

    def get(self, request):
        return Response({"email": request.user.email or request.user.username})


# ---------------------------------------------------------------- documents


class DocumentListView(APIView):
    permission_classes = [ReadOnlyOrAdmin]

    def get(self, request):
        rows = Document.objects.values("key", "updated_at")
        return Response(list(rows))


class DocumentAllView(APIView):
    """Every document in one response, {key: data}, so the website needs a single request."""

    permission_classes = [ReadOnlyOrAdmin]

    def get(self, request):
        return Response({doc.key: doc.data for doc in Document.objects.all()})


class DocumentDetailView(APIView):
    """GET (public) / PUT (admin) / DELETE (admin, resets to the site's defaults)."""

    permission_classes = [ReadOnlyOrAdmin]

    def get(self, request, key):
        try:
            return Response(DocumentSerializer(Document.objects.get(key=key)).data)
        except Document.DoesNotExist:
            return Response({"error": "Not found."}, status=status.HTTP_404_NOT_FOUND)

    def put(self, request, key):
        serializer = DocumentSerializer(data={"data": request.data.get("data")})
        serializer.is_valid(raise_exception=True)
        doc, _ = Document.objects.update_or_create(key=key, defaults={"data": serializer.validated_data["data"]})
        return Response(DocumentSerializer(doc).data)

    def delete(self, request, key):
        Document.objects.filter(key=key).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


# ---------------------------------------------------------------- blog


class BlogPostViewSet(viewsets.ModelViewSet):
    """Admins see every post; the public only sees published ones."""

    serializer_class = BlogPostSerializer
    permission_classes = [ReadOnlyOrAdmin]
    lookup_field = "slug"
    lookup_value_regex = "[^/]+"
    pagination_class = None

    def get_serializer_context(self):
        context = super().get_serializer_context()
        # The single hot post: most views; on a tie the most recent one wins.
        top = BlogPost.objects.filter(status=BlogPost.Status.PUBLISHED).order_by("-views", "-date", "-created_at").first()
        context["hot_slug"] = top.slug if top and top.views >= BlogPost.HOT_MIN_VIEWS else None
        return context

    def get_queryset(self):
        qs = BlogPost.objects.all()
        user = self.request.user
        if user and user.is_authenticated and user.is_staff:
            return qs
        return qs.filter(status=BlogPost.Status.PUBLISHED)

    @action(detail=False, methods=["post"])
    def bulk(self, request):
        """Adds the posts whose slug does not exist yet (used to import the starter posts)."""
        items = request.data.get("posts")
        if not isinstance(items, list):
            return Response({"error": "Send {posts: [...]}"}, status=status.HTTP_400_BAD_REQUEST)
        existing = set(BlogPost.objects.values_list("slug", flat=True))
        fresh = [item for item in items if isinstance(item, dict) and item.get("slug") not in existing]
        serializer = BlogPostSerializer(data=fresh, many=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"created": len(fresh)}, status=status.HTTP_201_CREATED)


class PostViewCountView(APIView):
    """POST /api/posts/<slug>/view/ — the website calls this when a post page is opened."""

    authentication_classes: list = []
    permission_classes: list = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "view"

    def post(self, request, slug):
        updated = BlogPost.objects.filter(slug=slug, status=BlogPost.Status.PUBLISHED).update(views=F("views") + 1)
        if not updated:
            return Response({"error": "Not found."}, status=status.HTTP_404_NOT_FOUND)
        return Response({"views": BlogPost.objects.get(slug=slug).views})


# ---------------------------------------------------------------- contact


class ContactSubmitView(APIView):
    """POST {name, email, address?, message} — the website's contact form.

    The message is always saved; the email goes to every active recipient (see Contact us in the admin).
    """

    authentication_classes: list = []
    permission_classes: list = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "contact"

    def post(self, request):
        # Hidden "website" field: people never fill it in, bots do. Pretend it worked.
        if request.data.get("website"):
            return Response({"ok": True}, status=status.HTTP_201_CREATED)

        serializer = ContactSubmitSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        message = ContactMessage.objects.create(
            name=data["name"].strip(), email=data["email"], address=data["address"].strip(), message=data["message"].strip()
        )
        try:
            message.emailed_to = send_contact_notification(message)
        except Exception as error:  # SMTP down, wrong password, ...
            logger.exception("Could not email contact message %s", message.pk)
            message.email_error = f"{type(error).__name__}: {error}"[:1000]
        message.save(update_fields=["emailed_to", "email_error"])
        return Response({"ok": True, "emailed": not message.email_error}, status=status.HTTP_201_CREATED)


class ContactRecipientViewSet(viewsets.ModelViewSet):
    """Who receives the contact-form emails. Admin only."""

    queryset = ContactRecipient.objects.all()
    serializer_class = ContactRecipientSerializer
    permission_classes = [IsAdmin]
    pagination_class = None


class ContactMessageViewSet(
    mixins.ListModelMixin, mixins.RetrieveModelMixin, mixins.DestroyModelMixin, viewsets.GenericViewSet
):
    """Messages received through the contact form. Admin only."""

    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [IsAdmin]
    pagination_class = None


class ContactTestEmailView(APIView):
    """POST — sends a sample email to the active recipients, to check that SMTP works."""

    permission_classes = [IsAdmin]

    def post(self, request):
        sample = ContactMessage(
            name="Test Visitor",
            email=request.user.email or "visitor@example.com",
            address="Kathmandu, Nepal",
            message="This is a test of the Diyo.ai contact form email.\n\nIf you can read this, email delivery works.",
            created_at=timezone.now(),
        )
        try:
            return Response({"ok": True, "emailed_to": send_contact_notification(sample, is_test=True)})
        except Exception as error:
            logger.exception("Test email failed")
            return Response({"ok": False, "error": f"{type(error).__name__}: {error}"}, status=status.HTTP_502_BAD_GATEWAY)


# ---------------------------------------------------------------- media

IMAGE_TYPES = {
    "jpg": lambda b: b.startswith(b"\xff\xd8\xff"),
    "png": lambda b: b.startswith(b"\x89PNG\r\n\x1a\n"),
    "gif": lambda b: b.startswith((b"GIF87a", b"GIF89a")),
    "webp": lambda b: b[:4] == b"RIFF" and b[8:12] == b"WEBP",
}
MAX_UPLOAD_BYTES = 5 * 1024 * 1024


class MediaUploadView(APIView):
    """POST multipart `file` -> {src: "/blog/uploads/<name>"}. Checks the real file signature."""

    permission_classes = [IsAdmin]
    parser_classes = [MultiPartParser]

    def post(self, request):
        file = request.FILES.get("file")
        if file is None:
            return Response({"error": "No file"}, status=status.HTTP_400_BAD_REQUEST)
        if file.size > MAX_UPLOAD_BYTES:
            return Response({"error": "Image is larger than 5 MB."}, status=status.HTTP_400_BAD_REQUEST)
        head = file.read(16)
        file.seek(0)
        ext = next((e for e, check in IMAGE_TYPES.items() if check(head)), None)
        if ext is None:
            return Response({"error": "Use a JPG, PNG, WebP or GIF image."}, status=status.HTTP_400_BAD_REQUEST)

        storage = FileSystemStorage(location=os.path.join(settings.MEDIA_ROOT, "blog", "uploads"))
        name = storage.save(f"{secrets.token_hex(8)}.{ext}", file)
        return Response({"src": f"/blog/uploads/{name}"}, status=status.HTTP_201_CREATED)
