import json
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

from cms.models import Document
from cms.serializers import BlogPostSerializer
from cms.models import BlogPost

DEFAULT_DIR = Path(settings.BASE_DIR).parent / "client" / "src" / "content" / "data"


class Command(BaseCommand):
    help = "One-time import of the edits the admin used to save as JSON files (client/src/content/data) into the database."

    def add_arguments(self, parser):
        parser.add_argument("--dir", default=str(DEFAULT_DIR))
        parser.add_argument("--overwrite", action="store_true", help="Replace documents that already exist in the database.")

    def handle(self, *args, dir, overwrite, **options):
        folder = Path(dir)
        if not folder.is_dir():
            raise CommandError(f"{folder} does not exist.")

        for file in sorted(folder.glob("*.json")):
            key = file.stem
            data = json.loads(file.read_text(encoding="utf8"))
            if key == "blog":
                posts = [{"status": "published", **p} for p in data.get("posts", []) if p.get("slug")]
                fresh = [p for p in posts if overwrite or not BlogPost.objects.filter(slug=p["slug"]).exists()]
                serializer = BlogPostSerializer(data=fresh, many=True)
                serializer.is_valid(raise_exception=True)
                serializer.save()
                self.stdout.write(f"blog: {len(fresh)} post(s) imported")
            elif overwrite or not Document.objects.filter(key=key).exists():
                Document.objects.update_or_create(key=key, defaults={"data": data})
                self.stdout.write(f"{key}: imported")
            else:
                self.stdout.write(f"{key}: already in the database, skipped")
