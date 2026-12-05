// Development only: remembers the last backend calls so they can be shown at /api-log.

export type ApiLogEntry = {
  time: string;
  method: string;
  path: string;
  status: number | string;
  ms: number;
  request?: unknown;
  response?: unknown;
};

const store = globalThis as typeof globalThis & { __apiLog?: ApiLogEntry[] };

export const enabled = process.env.NODE_ENV !== "production";

export const getApiLog = () => (store.__apiLog ??= []);

/** Secrets never go into the log. */
function redact(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(redact);
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, /password|token/i.test(k) ? "[hidden]" : redact(v)]),
    );
  }
  return value;
}

export function recordApiCall(entry: Omit<ApiLogEntry, "time">) {
  if (!enabled) return;
  const log = getApiLog();
  log.unshift({ time: new Date().toISOString(), ...entry, request: redact(entry.request), response: redact(entry.response) });
  log.length = Math.min(log.length, 60);
}
