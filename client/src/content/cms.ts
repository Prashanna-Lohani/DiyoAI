import { merge } from "./merge";

/** The backend (see ../../backend) that stores everything edited in the admin. */
export const API_URL = (process.env.CMS_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");

/** Edits made in the admin show up on the site within this many seconds. */
const REVALIDATE_SECONDS = 30;

/** In development, shows in the terminal each time the site asks the backend for content. */
const log = (call: string, status: number | string) => {
  if (process.env.NODE_ENV !== "production") console.log(`[cms] ${call} -> ${status}`);
};

/** Every saved document in one request: { settings: {...}, hero: {...}, ... }. */
async function loadAll(): Promise<Record<string, unknown>> {
  try {
    const res = await fetch(`${API_URL}/api/documents/all/`, { next: { revalidate: REVALIDATE_SECONDS } });
    log("GET /documents/all/", res.status);
    return res.ok ? ((await res.json()) as Record<string, unknown>) : {};
  } catch {
    log("GET /documents/all/", "backend unreachable, using built-in content");
    return {}; // backend unreachable: the site falls back to the defaults in the code
  }
}

export async function readOverride(key: string): Promise<unknown> {
  return (await loadAll())[key];
}

/** Defaults from the code, with anything saved in the admin laid on top. */
export async function getDoc<T>(key: string, defaults: T): Promise<T> {
  return merge(structuredClone(defaults), await readOverride(key));
}

/** Published blog posts from the backend, or null when it cannot be reached. */
export async function fetchBlogPosts<T>(): Promise<T[] | null> {
  try {
    const res = await fetch(`${API_URL}/api/posts/`, { next: { revalidate: REVALIDATE_SECONDS } });
    log("GET /posts/", res.status);
    return res.ok ? ((await res.json()) as T[]) : null;
  } catch {
    log("GET /posts/", "backend unreachable, using built-in posts");
    return null;
  }
}
