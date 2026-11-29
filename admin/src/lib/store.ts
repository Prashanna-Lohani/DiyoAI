import fs from "node:fs/promises";
import path from "node:path";

import { isImageValue, merge } from "@client/content/merge";

import type { DocDef } from "./docs";

// The admin and the website live side by side; edits are saved as JSON files
// inside the website project so they are committed and deployed with it.
const DATA_DIR = path.join(process.cwd(), "..", "client", "src", "content", "data");
const fileFor = (key: string) => path.join(DATA_DIR, `${key}.json`);

export async function readOverride(key: string): Promise<unknown> {
  try {
    return JSON.parse(await fs.readFile(fileFor(key), "utf8"));
  } catch {
    return undefined;
  }
}

/** The document as the website will show it: code defaults + saved edits. */
export async function readEffective(doc: DocDef) {
  const saved = await readOverride(doc.key);
  return { value: merge(doc.defaults(), saved) as Record<string, unknown>, hasSaved: saved !== undefined };
}

/** Images are managed in code, so they are never written to the JSON files. */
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
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(fileFor(key), JSON.stringify(stripImages(value), null, 2) + "\n", "utf8");
}

export async function deleteOverride(key: string) {
  await fs.rm(fileFor(key), { force: true });
}
