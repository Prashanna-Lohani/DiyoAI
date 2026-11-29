"use server";

import { createHash, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { SESSION_COOKIE, SESSION_MAX_AGE, createSession } from "@/lib/session";

export type LoginState = { error?: string };

// Compare hashes so the check takes the same time whatever the input.
const same = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const expectedEmail = process.env.ADMIN_EMAIL;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedEmail || !expectedPassword || !process.env.SESSION_SECRET) {
    return { error: "Admin login is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET in admin/.env.local." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const emailOk = same(email, expectedEmail.trim().toLowerCase());
  const passwordOk = same(password, expectedPassword);
  if (!emailOk || !passwordOk) {
    await new Promise((resolve) => setTimeout(resolve, 600)); // slow down guessing
    return { error: "Incorrect email or password." };
  }

  (await cookies()).set(SESSION_COOKIE, await createSession(email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  redirect("/");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}
