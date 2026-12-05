import { API_URL } from "@/content/cms";

const SLUG = /^[a-z0-9][a-z0-9_-]{0,99}$/i;
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse/i;

// Passes a "post opened" event on to the backend, which keeps the counter.
export async function POST(request: Request) {
  const { slug } = (await request.json().catch(() => ({}))) as { slug?: unknown };
  if (typeof slug !== "string" || !SLUG.test(slug)) return new Response(null, { status: 400 });
  if (BOT.test(request.headers.get("user-agent") ?? "")) return new Response(null, { status: 204 });

  try {
    const res = await fetch(`${API_URL}/api/posts/${slug}/view/`, { method: "POST", cache: "no-store" });
    return new Response(null, { status: res.ok ? 204 : res.status });
  } catch {
    return new Response(null, { status: 204 }); // backend down: nothing to count, nothing to show
  }
}
