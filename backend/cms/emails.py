import re
from email.mime.image import MIMEImage
from email.utils import formataddr
from pathlib import Path
from urllib.parse import quote

from django.conf import settings
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils import timezone

from .models import ContactRecipient

LOGO = Path(__file__).parent / "email_assets" / "logo-dark.png"


def _one_line(value: str, limit: int) -> str:
    """Header-safe text: no line breaks or angle brackets."""
    return re.sub(r"[\r\n<>]+", " ", value).strip()[:limit]


def active_recipients() -> list[str]:
    emails = list(ContactRecipient.objects.filter(is_active=True).values_list("email", flat=True))
    return emails or [settings.CONTACT_FALLBACK_EMAIL]


def send_contact_notification(message, *, is_test: bool = False) -> list[str]:
    """Emails a contact-form message to every active recipient. Returns who it was sent to.

    Raises the underlying SMTP error if sending fails; the caller decides what to do with it.
    """
    recipients = active_recipients()
    name = _one_line(message.name, 100)
    now = timezone.localtime(message.created_at or timezone.now())
    context = {
        "name": name,
        "email": message.email,
        "address": _one_line(message.address, 200),
        "message": message.message,
        "is_test": is_test,
        "received": now.strftime("%A, %d %B %Y at %H:%M %Z"),
        "year": now.year,
        "preview": _one_line(message.message, 110),
        "reply_subject": quote("Re: your message to Diyo.ai"),
    }
    subject = f"{'[Test] ' if is_test else ''}New contact message from {name}"

    mail = EmailMultiAlternatives(
        subject=subject,
        body=render_to_string("cms/email/contact_notification.txt", context),
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=recipients,
        reply_to=[formataddr((name, message.email))],  # quotes names containing ":" or ","
    )
    mail.attach_alternative(render_to_string("cms/email/contact_notification.html", context), "text/html")

    # The logo travels inside the email so it shows without loading anything from the web.
    mail.mixed_subtype = "related"
    logo = MIMEImage(LOGO.read_bytes(), _subtype="png")
    logo.add_header("Content-ID", "<diyo-logo>")
    logo.add_header("Content-Disposition", "inline", filename="diyo-logo.png")
    mail.attach(logo)

    mail.send(fail_silently=False)
    if settings.EMAIL_BACKEND.endswith("console.EmailBackend"):
        # Nothing was really sent: it was only printed in the server terminal.
        raise RuntimeError(
            "Email is not set up on the server, so nothing was sent. "
            "Add EMAIL_HOST_USER and EMAIL_HOST_PASSWORD to backend/.env and restart the backend."
        )
    return recipients
