import Link from "next/link";

import { formatDate, type BlogStatus } from "@client/content/blog";

import { getPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

const TABS: { key: "all" | BlogStatus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "published", label: "Published" },
  { key: "draft", label: "Drafts" },
  { key: "archived", label: "Archived" },
];

const BADGE: Record<BlogStatus, string> = {
  published: "text-emerald-700 dark:text-emerald-300",
  draft: "text-amber-700 dark:text-amber-300",
  archived: "text-muted-foreground",
};

export default async function BlogList({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const all = await getPosts();
  const status = (await searchParams).status;
  const tab = TABS.find((t) => t.key === status)?.key ?? "all";
  const stateOf = (p: (typeof all)[number]): BlogStatus => p.status ?? "published";
  const count = (key: (typeof TABS)[number]["key"]) => (key === "all" ? all.length : all.filter((p) => stateOf(p) === key).length);
  const posts = tab === "all" ? all : all.filter((p) => stateOf(p) === tab);

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Blog posts</h1>
          <p className="mt-1 text-muted-foreground">Only published posts appear on the website.</p>
        </div>
        <Link
          href="/blog/new"
          className="inline-flex h-11 items-center rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition hover:-translate-y-0.5"
        >
          + New post
        </Link>
      </div>

      <div role="tablist" aria-label="Filter posts" className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={t.key === "all" ? "/blog" : `/blog?status=${t.key}`}
            role="tab"
            aria-selected={tab === t.key}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
              tab === t.key ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted"
            }`}
          >
            {t.label} <span className="opacity-70">{count(t.key)}</span>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post) => {
          const state = stateOf(post);
          return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 ${
                state === "archived" ? "opacity-70" : ""
              }`}
            >
              <div
                className="relative h-32 bg-linear-to-br from-primary to-primary/50 bg-cover bg-center"
                style={post.image ? { backgroundImage: `url(/api/media${post.image})` } : undefined}
                aria-hidden="true"
              >
                <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold capitalize bg-card/95 shadow-sm backdrop-blur ${BADGE[state]}`}>
                  {state}
                </span>
                {post.hot && (
                  <span className="absolute top-3 right-3 rounded-full bg-linear-to-r from-orange-500 to-rose-500 px-3 py-1 text-xs font-extrabold tracking-wide text-white uppercase shadow-sm">
                    🔥 Hot
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-bold tracking-widest text-primary uppercase">{post.category}</span>
                <strong className="mt-1 text-lg leading-snug group-hover:text-primary">{post.title || "Untitled"}</strong>
                <span className="mt-auto pt-4 text-xs text-muted-foreground">
                  {post.author && `${post.author} · `}
                  {formatDate(post.date)}
                  {post.views !== undefined && ` · ${post.views.toLocaleString("en-US")} ${post.views === 1 ? "view" : "views"}`}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      {posts.length === 0 && (
        <p className="mt-10 rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
          {tab === "all" ? "No posts yet. Click “New post” to write the first one." : `No ${tab} posts.`}
        </p>
      )}
    </div>
  );
}
