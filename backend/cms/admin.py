import json

from django import forms
from django.contrib import admin
from django.db.models import Case, IntegerField, Value, When

from .models import BlogPost, ContactMessage, ContactRecipient, Document
from .sections import GROUPS, SECTIONS


class GroupFilter(admin.SimpleListFilter):
    title = "group"
    parameter_name = "group"

    def lookups(self, request, model_admin):
        return [(g, g) for g in GROUPS]

    def queryset(self, request, queryset):
        if self.value():
            keys = [k for k, (_, g) in SECTIONS.items() if g == self.value()]
            return queryset.filter(key__in=keys)
        return queryset


class IndentedJSONField(forms.JSONField):
    """Shows the JSON indented so the content is easy to read and edit."""

    def prepare_value(self, value):
        if isinstance(value, forms.fields.InvalidJSONInput):
            return value
        return json.dumps(value, indent=2, ensure_ascii=False)


class DocumentForm(forms.ModelForm):
    data = IndentedJSONField(
        widget=forms.Textarea(attrs={"rows": 32, "style": "width:100%;font-family:monospace;font-size:13px"}),
        help_text="The content of this section as JSON.",
    )

    class Meta:
        model = Document
        fields = ["key", "data"]


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    form = DocumentForm
    list_display = ("section", "group", "key", "updated_at")
    list_display_links = ("section",)
    list_filter = (GroupFilter,)
    search_fields = ("key",)
    readonly_fields = ("section", "group", "updated_at")
    fields = ("section", "group", "key", "data", "updated_at")

    def get_queryset(self, request):
        # Same order as the admin app's sidebar.
        order = Case(
            *[When(key=key, then=Value(i)) for i, key in enumerate(SECTIONS)],
            default=Value(len(SECTIONS)),
            output_field=IntegerField(),
        )
        return self.model._default_manager.annotate(_order=order).order_by("_order", "key")

    def get_ordering(self, request):
        return ["_order", "key"]

    @admin.display(description="Section")
    def section(self, obj):
        return SECTIONS.get(obj.key, (obj.key, "Other"))[0]

    @admin.display(description="Group")
    def group(self, obj):
        return SECTIONS.get(obj.key, (obj.key, "Other"))[1]

    def get_readonly_fields(self, request, obj=None):
        # The key links the row to a page on the site, so it is fixed once created.
        return (*self.readonly_fields, "key") if obj else self.readonly_fields


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "status", "views", "category", "author", "date", "updated_at")
    list_filter = ("status", "category")
    search_fields = ("title", "slug", "excerpt", "content")
    date_hierarchy = "date"
    readonly_fields = ("views", "created_at", "updated_at")


@admin.register(ContactRecipient)
class ContactRecipientAdmin(admin.ModelAdmin):
    list_display = ("email", "name", "is_active", "created_at")
    list_filter = ("is_active",)
    search_fields = ("email", "name")


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "created_at", "delivered")
    search_fields = ("name", "email", "message")
    readonly_fields = ("name", "email", "address", "message", "created_at", "emailed_to", "email_error")

    @admin.display(boolean=True, description="Emailed")
    def delivered(self, obj):
        return not obj.email_error and bool(obj.emailed_to)

    def has_add_permission(self, request):
        return False
