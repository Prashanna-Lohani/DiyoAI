"use server";

import { revalidatePath } from "next/cache";

import { ApiError, api } from "@/lib/api";

export type Result = { ok: true } | { ok: false; error: string };

const fail = (error: unknown): Result => ({
  ok: false,
  error: error instanceof ApiError ? error.message : "Something went wrong. Please try again.",
});

const isRedirect = (error: unknown) =>
  typeof error === "object" && error !== null && String((error as { digest?: unknown }).digest).startsWith("NEXT_REDIRECT");

async function run(work: () => Promise<unknown>): Promise<Result> {
  try {
    await work();
  } catch (error) {
    // A rejected session redirects to the login page; let that through.
    if (isRedirect(error)) throw error;
    return fail(error);
  }
  revalidatePath("/contact");
  return { ok: true };
}

export async function addRecipient(email: string, name: string): Promise<Result> {
  const clean = email.trim();
  if (!clean) return { ok: false, error: "Please enter an email address." };
  return run(() => api("/contact/recipients/", { method: "POST", json: { email: clean, name: name.trim().slice(0, 100) } }));
}

export async function setRecipientActive(id: number, active: boolean): Promise<Result> {
  return run(() => api(`/contact/recipients/${id}/`, { method: "PATCH", json: { is_active: active } }));
}

export async function removeRecipient(id: number): Promise<Result> {
  return run(() => api(`/contact/recipients/${id}/`, { method: "DELETE" }));
}

export async function deleteMessage(id: number): Promise<Result> {
  return run(() => api(`/contact/messages/${id}/`, { method: "DELETE" }));
}

export async function sendTestEmail(): Promise<{ ok: true; to: string[] } | { ok: false; error: string }> {
  try {
    const result = await api<{ emailed_to: string[] }>("/contact/test/", { method: "POST" });
    return { ok: true, to: result.emailed_to };
  } catch (error) {
    if (isRedirect(error)) throw error;
    return fail(error) as { ok: false; error: string };
  }
}
