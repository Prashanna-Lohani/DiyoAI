import { NextResponse } from "next/server";

import { API_URL } from "@/content/cms";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The backend saves the message and emails it to the addresses chosen in the admin (Contact us).
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const message = String(body?.message ?? "").trim();
  const address = String(body?.address ?? "").trim();
  const website = String(body?.website ?? ""); // hidden field: only bots fill it in

  if (!name || !EMAIL.test(email) || !message) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  try {
    const res = await fetch(`${API_URL}/api/contact/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, address, message, website }),
      cache: "no-store",
    });
    if (res.status === 400) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    if (!res.ok) return NextResponse.json({ error: "Could not send your message" }, { status: res.status === 429 ? 429 : 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not send your message" }, { status: 503 });
  }
}
