import fs from "node:fs";
import path from "node:path";

import { merge } from "./merge";

/** Where the admin app saves edits: one JSON file per editable document. */
export const DATA_DIR = path.join(process.cwd(), "src", "content", "data");

export function readOverride(key: string): unknown {
  try {
    return JSON.parse(fs.readFileSync(path.join(DATA_DIR, `${key}.json`), "utf8"));
  } catch {
    return undefined;
  }
}

/** Defaults from the code, with anything saved in the admin laid on top. */
export function getDoc<T>(key: string, defaults: T): T {
  return merge(structuredClone(defaults), readOverride(key));
}
