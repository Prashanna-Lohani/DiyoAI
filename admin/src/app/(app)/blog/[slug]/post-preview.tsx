"use client";

import { useEffect, useState } from "react";

import { formatDate, type BlogPost } from "@client/content/blog";

import { toEditorHtml } from "./rich-editor";

/** Full-screen preview of the post as visitors will see it. */
export function PostPreview({
  post,
  onClose,
  actions,
}: {
  post: BlogPost;
  onClose: () => void;
  actions?: React.ReactNode;
}) {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const html = toEditorHtml(post.content ?? "");

  return (
    <div role="dialog" aria-modal="true" aria-label="Post preview" className="fixed inset-0 z-90 flex flex-col bg-muted">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">Preview</span>
          <span className="hidden text-sm text-muted-foreground sm:inline">
            This is how the post will look to visitors. {post.status === "published" ? "" : "It is not published yet."}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex overflow-hidden rounded-lg border border-border text-xs font-semibold">
            {([false, true] as const).map((isMobile) => (
              <button
                key={String(isMobile)}
                type="button"
                onClick={() => setMobile(isMobile)}
                aria-pressed={mobile === isMobile}
                className={`cursor-pointer px-3 py-1.5 ${mobile === isMobile ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
              >
                {isMobile ? "Mobile" : "Desktop"}
              </button>
            ))}
          </div>
          {actions}
          <button
            type="button"
            onClick={onClose}
            className="h-9 cursor-pointer rounded-xl border border-border bg-card px-4 text-sm font-semibold hover:bg-muted"
          >
            Back to editing
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <article
          className={`mx-auto overflow-hidden rounded-3xl border border-border bg-background px-6 py-10 shadow-xl md:px-10 ${
            mobile ? "max-w-[390px]" : "max-w-3xl"
          }`}
        >
          <span className="block text-xs font-bold tracking-widest text-primary uppercase">{post.category || "Category"}</span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{post.title || "Untitled post"}</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {post.author && `${post.author} · `}
            {formatDate(post.date)}
          </p>
          <div
            className="mt-8 h-52 w-full rounded-2xl bg-linear-to-br from-primary to-primary/50 bg-cover bg-center md:h-[360px]"
            style={post.image ? { backgroundImage: `url(/api/media${post.image})` } : undefined}
            aria-hidden="true"
          />
          {html.trim() ? (
            <div className="rich-content mt-8" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <p className="mt-8 text-muted-foreground">Nothing written yet.</p>
          )}
        </article>

        <div className="mx-auto mt-8 max-w-3xl">
          <h2 className="mb-3 text-sm font-bold tracking-widest text-muted-foreground uppercase">Card on the blog page</h2>
          <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
            <div
              className="relative h-44 bg-linear-to-br from-primary to-primary/50 bg-cover bg-center"
              style={post.image ? { backgroundImage: `url(/api/media${post.image})` } : undefined}
            >
              <span className="absolute top-4 left-4 rounded-full bg-card/90 px-3 py-1 text-xs font-bold text-primary">{post.category || "Category"}</span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold">{post.title || "Untitled post"}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{post.excerpt || "No summary yet."}</p>
              <div className="mt-5 text-xs text-muted-foreground">{formatDate(post.date)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
