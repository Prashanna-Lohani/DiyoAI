"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

import { getDocDef } from "@/lib/docs";
import { SESSION_COOKIE, verifySession } from "@/lib/session";
import { deleteOverride, writeOverride } from "@/lib/store";

export type SaveResult = { ok: true } | { ok: false; error: string };

async function guard(key: string) {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) return { error: "You are signed out. Please sign in again." };
  if (!getDocDef(key)) return { error: "Unknown document." };
  return null;
}

export async function saveDoc(key: string, json: string): Promise<SaveResult> {
  const denied = await guard(key);
  if (denied) return { ok: false, ...denied };
  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    return { ok: false, error: "Could not read the form data." };
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { ok: false, error: "Invalid document." };
  }
  try {
    await writeOverride(key, value);
  } catch (error) {
    return { ok: false, error: `Could not save: ${error instanceof Error ? error.message : "unknown error"}` };
  }
  revalidatePath(`/content/${key}`);
  return { ok: true };
}

export async function resetDoc(key: string): Promise<SaveResult> {
  const denied = await guard(key);
  if (denied) return { ok: false, ...denied };
  try {
    await deleteOverride(key);
  } catch (error) {
    return { ok: false, error: `Could not reset: ${error instanceof Error ? error.message : "unknown error"}` };
  }
  revalidatePath(`/content/${key}`);
  return { ok: true };
}
