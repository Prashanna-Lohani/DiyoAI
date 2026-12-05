from django.urls import include, path
from rest_framework.routers import DefaultRouter

from . import views

router = DefaultRouter()
router.register("posts", views.BlogPostViewSet, basename="post")
router.register("contact/recipients", views.ContactRecipientViewSet, basename="contact-recipient")
router.register("contact/messages", views.ContactMessageViewSet, basename="contact-message")

urlpatterns = [
    path("auth/login/", views.LoginView.as_view()),
    path("auth/logout/", views.LogoutView.as_view()),
    path("auth/me/", views.MeView.as_view()),
    path("documents/", views.DocumentListView.as_view()),
    path("documents/all/", views.DocumentAllView.as_view()),
    path("documents/<slug:key>/", views.DocumentDetailView.as_view()),
    path("posts/<str:slug>/view/", views.PostViewCountView.as_view()),
    path("contact/", views.ContactSubmitView.as_view()),
    path("contact/test/", views.ContactTestEmailView.as_view()),
    path("media/", views.MediaUploadView.as_view()),
    path("", include(router.urls)),
]
