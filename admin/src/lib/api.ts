import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { recordApiCall } from "./api-log";
import { SESSION_COOKIE, verifySession } from "./session";

/** The Django backend (backend/). Set API_URL in admin/.env.local. */
export const API_URL = (process.env.API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

/** Turns DRF error bodies ({error}, {detail} or {field: ["msg"]}) into one readable line. */
function messageFrom(body: unknown, fallback: string) {
  if (typeof body !== "object" || body === null) return fallback;
  const b = body as Record<string, unknown>;
  if (typeof b.error === "string") return b.error;
  if (typeof b.detail === "string") return b.detail;
  for (const [field, value] of Object.entries(b)) {
    const text = Array.isArray(value) ? value.join(" ") : typeof value === "string" ? value : "";
    if (text) return `${field}: ${text}`;
  }
  return fallback;
}

type Options = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  json?: unknown;
  form?: FormData;
  /** Defaults to the signed-in admin's token; pass null for public calls such as login. */
  token?: string | null;
  /** When the backend no longer accepts the token, send the admin back to sign in (default). */
  signOutOnExpired?: boolean;
};

export async function api<T = unknown>(path: string, { method = "GET", json, form, token, signOutOnExpired = true }: Options = {}): Promise<T> {
  const auth = token === undefined ? (await verifySession((await cookies()).get(SESSION_COOKIE)?.value))?.token : token;

  const started = Date.now();
  const request = form ? "[file upload]" : json;
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      cache: "no-store",
      headers: {
        ...(auth ? { Authorization: `Token ${auth}` } : {}),
        ...(json !== undefined ? { "Content-Type": "application/json" } : {}),
      },
      body: form ?? (json !== undefined ? JSON.stringify(json) : undefined),
    });
  } catch {
    recordApiCall({ method, path, status: "unreachable", ms: Date.now() - started, request });
    throw new ApiError(`Cannot reach the backend at ${API_URL}. Is it running?`, 0);
  }

  if (process.env.NODE_ENV !== "production") console.log(`[api] ${method} ${path} -> ${res.status}`);

  const body = res.status === 204 ? undefined : await res.json().catch(() => undefined);
  recordApiCall({ method, path, status: res.status, ms: Date.now() - started, request, response: body });
  // The session cookie is still valid but the backend no longer knows its token.
  if (res.status === 401 && auth && signOutOnExpired) redirect("/session-expired");
  if (res.status === 204) return undefined as T;
  if (!res.ok) throw new ApiError(messageFrom(body, `Request failed (${res.status}).`), res.status);
  return body as T;
}
