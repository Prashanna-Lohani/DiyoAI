import { NextResponse } from "next/server";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const message = String(body?.message ?? "").trim();
  const address = String(body?.address ?? "").trim();

  if (!name || !EMAIL.test(email) || !message) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  // TODO: deliver the message (email service or CRM).
  console.log("Contact form submission", { name, email, address, message });

  return NextResponse.json({ ok: true });
}
