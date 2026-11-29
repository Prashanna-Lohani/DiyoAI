import { randomBytes } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";

import { MEDIA_DIR } from "@/lib/media";

export const runtime = "nodejs";

const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};
const MAX_BYTES = 5 * 1024 * 1024;

// Saves an uploaded picture into the website's public/blog/uploads folder.
// (The middleware already requires a signed-in session for /api routes.)
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });

  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ error: "Use a JPG, PNG, WebP or GIF image." }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Image is larger than 5 MB." }, { status: 400 });

  const name = `${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
  await fs.mkdir(path.join(MEDIA_DIR, "uploads"), { recursive: true });
  await fs.writeFile(path.join(MEDIA_DIR, "uploads", name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ src: `/blog/uploads/${name}` });
}
