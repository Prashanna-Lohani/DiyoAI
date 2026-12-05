import Link from "next/link";
import { notFound } from "next/navigation";

import { enabled, getApiLog } from "@/lib/api-log";

export const dynamic = "force-dynamic";

const pretty = (value: unknown) => {
  const text = JSON.stringify(value, null, 2) ?? "";
  return text.length > 20000 ? `${text.slice(0, 20000)}\n… (cut, ${text.length} characters in total)` : text;
};

export default function ApiLog() {
  if (!enabled) notFound();
  const calls = getApiLog();

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">API activity</h1>
          <p className="mt-1 text-muted-foreground">
            The latest calls this admin made to the backend, with what was sent and what came back. Development only; passwords and
            tokens are hidden.
          </p>
        </div>
        <Link
          href="/api-log"
          className="inline-flex h-11 items-center rounded-xl border border-border px-5 text-sm font-semibold transition hover:bg-muted"
        >
          Refresh
        </Link>
      </div>

      {calls.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-border bg-card p-6 text-muted-foreground">
          Nothing yet. Open a section or save something, then refresh this page.
        </p>
      ) : (
        <ul className="mt-8 flex flex-col gap-3">
          {calls.map((call, i) => {
            const ok = typeof call.status === "number" && call.status < 400;
            return (
              <li key={`${call.time}-${i}`} className="rounded-2xl border border-border bg-card">
                <details open={i === 0}>
                  <summary className="flex cursor-pointer flex-wrap items-center gap-3 px-5 py-4 text-sm">
                    <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-bold">{call.method}</span>
                    <span className="font-mono">/api{call.path}</span>
                    <span className={`font-bold ${ok ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                      {call.status}
                    </span>
                    <span className="text-muted-foreground">
                      {call.ms} ms · {new Date(call.time).toLocaleTimeString()}
                    </span>
                  </summary>
                  <div className="grid gap-4 border-t border-border p-5 lg:grid-cols-2">
                    <div className="min-w-0">
                      <div className="mb-1 text-xs font-bold tracking-widest text-muted-foreground uppercase">Sent</div>
                      <pre className="max-h-96 overflow-auto rounded-xl bg-muted p-3 text-xs break-words whitespace-pre-wrap">
                        {call.request === undefined ? "(nothing)" : pretty(call.request)}
                      </pre>
                    </div>
                    <div className="min-w-0">
                      <div className="mb-1 text-xs font-bold tracking-widest text-muted-foreground uppercase">Response</div>
                      <pre className="max-h-96 overflow-auto rounded-xl bg-muted p-3 text-xs break-words whitespace-pre-wrap">
                        {call.response === undefined ? "(empty)" : pretty(call.response)}
                      </pre>
                    </div>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
