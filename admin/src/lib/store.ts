import { DEFAULT_CONTENT } from "@client/content/defaults";
import { isImageValue, merge } from "@client/content/merge";
import { fillNavDescriptions } from "@client/content/nav";
import type { NavItem } from "@client/content/types";

import { ApiError, api } from "./api";
import type { DocDef } from "./docs";

// Edits are saved in the backend database (Django, /api/documents/<key>/) as JSON.
// Only the changes are stored; the website layers them over its code defaults.

/** The saved edits for a document, or undefined when nothing has been saved. */
export async function readOverride(key: string): Promise<unknown> {
  try {
    return (await api<{ data: unknown }>(`/documents/${key}/`)).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return undefined;
    throw error;
  }
}

/** The document as the website will show it: code defaults + saved edits. */
export async function readEffective(doc: DocDef) {
  const saved = await readOverride(doc.key);
  const value = merge(doc.defaults(), saved) as Record<string, unknown>;
  // Show the menu captions the website will use, even for menus saved without them.
  if (doc.key === "settings" && Array.isArray(value.nav)) {
    value.nav = fillNavDescriptions(value.nav as NavItem[], DEFAULT_CONTENT.settings.nav);
  }
  return { value, hasSaved: saved !== undefined };
}

/** Images are managed in code, so they are never saved with the edits. */
function stripImages(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripImages);
  if (typeof value === "object" && value !== null) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (!isImageValue(v)) out[k] = stripImages(v);
    }
    return out;
  }
  return value;
}

export async function writeOverride(key: string, value: unknown) {
  await api(`/documents/${key}/`, { method: "PUT", json: { data: stripImages(value) } });
}

export async function deleteOverride(key: string) {
  await api(`/documents/${key}/`, { method: "DELETE" });
}
