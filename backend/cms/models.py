from django.db import models


class Document(models.Model):
    """One editable page/section of the website, stored as JSON.

    `key` matches the admin's document keys (settings, hero, docs, ...).
    `data` holds only the edits; the website layers them over its defaults.
    """

    key = models.SlugField(max_length=100, unique=True)
    data = models.JSONField(default=dict)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["key"]
        verbose_name = "site content section"
        verbose_name_plural = "site content (all sections)"

    def __str__(self):
        from .sections import SECTIONS

        return SECTIONS.get(self.key, (self.key, "Other"))[0]


class BlogPost(models.Model):
    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        PUBLISHED = "published", "Published"
        ARCHIVED = "archived", "Archived"

    slug = models.SlugField(max_length=100, unique=True)
    title = models.CharField(max_length=200)
    status = models.CharField(max_length=10, choices=Status.choices, default=Status.DRAFT)
    excerpt = models.CharField(max_length=400, blank=True)
    category = models.CharField(max_length=60, default="General")
    author = models.CharField(max_length=80, blank=True)
    date = models.DateField()
    # Cover image path, e.g. /blog/uploads/123.jpg
    image = models.CharField(max_length=300, blank=True)
    # Rich text (sanitised HTML) written in the admin editor.
    content = models.TextField(blank=True)
    # How many times the post page was opened (counted by the website).
    views = models.PositiveIntegerField(default=0)
    # Plain paragraphs, for older posts that predate the rich editor.
    body = models.JSONField(default=list, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    # The most-viewed published post is "hot" (the most recent one if several are tied),
    # but only once it has at least this many views, so a single click does not crown a post.
    HOT_MIN_VIEWS = 3

    class Meta:
        ordering = ["-date", "-created_at"]

    def __str__(self):
        return self.title


class ContactRecipient(models.Model):
    """An admin address that receives the messages sent through the website's contact form."""

    email = models.EmailField(unique=True)
    name = models.CharField(max_length=100, blank=True)
    is_active = models.BooleanField(default=True, help_text="Untick to pause emails to this address.")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]

    def __str__(self):
        return f"{self.name} <{self.email}>" if self.name else self.email


class ContactMessage(models.Model):
    """Every message sent through the contact form, kept even if the email could not be delivered."""

    name = models.CharField(max_length=100)
    email = models.EmailField()
    address = models.CharField(max_length=200, blank=True)
    message = models.TextField(max_length=5000)
    created_at = models.DateTimeField(auto_now_add=True)
    emailed_to = models.JSONField(default=list, blank=True)
    email_error = models.TextField(blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} ({self.created_at:%Y-%m-%d %H:%M})"
