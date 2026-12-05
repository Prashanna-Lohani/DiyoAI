import { API_URL } from "@/content/cms";

export const dynamic = "force-dynamic";

// Development only: open /api/cms-debug to see exactly what the website gets from the backend.
export async function GET() {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });

  const calls = [];
  for (const path of ["/api/documents/all/", "/api/posts/"]) {
    const started = Date.now();
    try {
      const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
      calls.push({ request: `GET ${API_URL}${path}`, status: res.status, ms: Date.now() - started, response: await res.json().catch(() => null) });
    } catch {
      calls.push({ request: `GET ${API_URL}${path}`, status: "backend unreachable", note: "the site shows its built-in content" });
    }
  }
  return new Response(JSON.stringify({ backend: API_URL, calls }, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
