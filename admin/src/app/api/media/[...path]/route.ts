import fs from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";

import { API_URL } from "@/lib/api";
import { MEDIA_DIR } from "@/lib/media";

export const runtime = "nodejs";

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

const notFound = () => new NextResponse("Not found", { status: 404 });
const headers = (type: string) => ({ "Content-Type": type, "Cache-Control": "private, max-age=60" });

// Lets the editor preview blog pictures: /api/media/blog/x.jpg
//  - blog/uploads/…  were uploaded through the admin and live on the backend
//  - everything else is a picture shipped with the website (client/public/blog)
export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const [first, ...rest] = (await params).path;
  const type = TYPES[path.extname(rest.join("/")).toLowerCase()];
  if (first !== "blog" || !type) return notFound();

  if (rest[0] === "uploads" && rest.length === 2 && /^[\w.-]+$/.test(rest[1])) {
    try {
      const res = await fetch(`${API_URL}/media/blog/uploads/${rest[1]}`, { cache: "no-store" });
      if (!res.ok) return notFound();
      return new NextResponse(await res.arrayBuffer(), { headers: headers(type) });
    } catch {
      return notFound();
    }
  }

  const file = path.resolve(MEDIA_DIR, ...rest);
  if (!file.startsWith(MEDIA_DIR + path.sep)) return notFound();
  try {
    return new NextResponse(await fs.readFile(file), { headers: headers(type) });
  } catch {
    return notFound();
  }
}
