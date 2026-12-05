"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { ApiError, api } from "@/lib/api";
import { SESSION_COOKIE, SESSION_MAX_AGE, createSession } from "@/lib/session";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!process.env.SESSION_SECRET) {
    return { error: "Admin login is not configured. Set SESSION_SECRET in admin/.env.local." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  // The backend checks the account and hands back an API token.
  let result: { token: string; email: string };
  try {
    result = await api("/auth/login/", { method: "POST", json: { email, password }, token: null });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      await new Promise((resolve) => setTimeout(resolve, 600)); // slow down guessing
      return { error: "Incorrect email or password." };
    }
    return { error: error instanceof ApiError ? error.message : "Could not sign in." };
  }

  (await cookies()).set(SESSION_COOKIE, await createSession(result.email, result.token), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  redirect("/");
}

export async function logout() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/login");
}
