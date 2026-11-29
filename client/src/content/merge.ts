// Pure helpers (no Node APIs) so both the website and the admin app can use them.

type Json = Record<string, unknown>;

export const isPlainObject = (v: unknown): v is Json =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** An image object such as `{ src, width, height }` (managed in code, not editable in the admin). */
export const isImageValue = (v: unknown): boolean =>
  isPlainObject(v) &&
  typeof v.src === "string" &&
  typeof v.width === "number" &&
  typeof v.height === "number";

/**
 * Images are managed in code, so a saved list item that has lost its image
 * (the admin never writes them) gets the default item's image back.
 */
function restoreImages(base: unknown, override: unknown): unknown {
  if (Array.isArray(override)) {
    return override.map((item, i) =>
      restoreImages(Array.isArray(base) ? base[i] : undefined, item),
    );
  }
  if (isPlainObject(override) && isPlainObject(base)) {
    const out: Json = { ...override };
    for (const key of Object.keys(base)) {
      if (isImageValue(base[key]) && !(key in override)) out[key] = base[key];
      else if (key in override) out[key] = restoreImages(base[key], override[key]);
    }
    return out;
  }
  return override;
}

/**
 * Overlays saved values on the defaults. Objects merge field by field. A saved
 * list replaces the default list entirely (an empty list means "none").
 */
export function merge<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? restoreImages(base, override) : base) as T;
  }
  if (isPlainObject(base) && isPlainObject(override)) {
    const out: Json = { ...base };
    for (const key of Object.keys(override)) {
      out[key] = merge(out[key], override[key]);
    }
    return out as T;
  }
  if (isImageValue(base)) return base; // images always come from the code
  return typeof override === typeof base || base === undefined
    ? (override as T)
    : base;
}
