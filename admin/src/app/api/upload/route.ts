import { NextResponse } from "next/server";

import { ApiError, api } from "@/lib/api";

export const runtime = "nodejs";

// Sends an uploaded picture to the backend, which checks and stores it.
// (The middleware already requires a signed-in session for /api routes.)
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });

  try {
    const result = await api<{ src: string }>("/media/", { method: "POST", form: form ?? undefined, signOutOnExpired: false });
    return NextResponse.json(result);
  } catch (error) {
    const status = error instanceof ApiError && error.status >= 400 && error.status < 500 ? error.status : 502;
    return NextResponse.json({ error: error instanceof Error ? error.message : "Upload failed" }, { status });
  }
}
