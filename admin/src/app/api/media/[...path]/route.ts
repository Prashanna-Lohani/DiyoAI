import fs from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";

import { MEDIA_DIR } from "@/lib/media";

export const runtime = "nodejs";

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

// Lets the editor preview the website's blog pictures: /api/media/blog/x.jpg
export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const [first, ...rest] = (await params).path;
  const type = TYPES[path.extname(rest.join("/")).toLowerCase()];
  if (first !== "blog" || !type) return new NextResponse("Not found", { status: 404 });

  const file = path.resolve(MEDIA_DIR, ...rest);
  if (!file.startsWith(MEDIA_DIR + path.sep)) return new NextResponse("Not found", { status: 404 });
  try {
    return new NextResponse(await fs.readFile(file), { headers: { "Content-Type": type, "Cache-Control": "private, max-age=60" } });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
