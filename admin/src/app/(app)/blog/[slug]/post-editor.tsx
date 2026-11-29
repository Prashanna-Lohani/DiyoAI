"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import type { BlogPost, BlogStatus } from "@client/content/blog";

import { useConfirm, useUnsaved } from "@/components/dialogs";
import { slugify } from "@/lib/slug";

import { savePost } from "../actions";
import { PostPreview } from "./post-preview";
import { RichEditor } from "./rich-editor";

const INPUT =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

export function PostEditor({
  original,
  initial,
  categories,
}: {
  original: string | null;
  initial: BlogPost;
  categories: string[];
}) {
  const router = useRouter();
  const confirm = useConfirm();
  const { setDirty } = useUnsaved();
  const [post, setPost] = useState<BlogPost>(initial);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [slugTouched, setSlugTouched] = useState(original !== null);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const [coverBusy, setCoverBusy] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const coverInput = useRef<HTMLInputElement>(null);

  const dirty = useMemo(() => JSON.stringify(post) !== saved, [post, saved]);
  useEffect(() => {
    setDirty(dirty);
    return () => setDirty(false);
  }, [dirty, setDirty]);

  const patch = (changes: Partial<BlogPost>) => {
    setStatus(null);
    setPost((p) => ({ ...p, ...changes }));
  };

  const onTitle = (title: string) => patch({ title, ...(slugTouched ? {} : { slug: slugify(title) }) });

  const postStatus: BlogStatus = post.status ?? "draft";

  /** Saves the post with the given status (draft, published or archived). */
  const persist = (next: BlogStatus, message: string) =>
    startTransition(async () => {
      const result = await savePost(original, { ...post, status: next });
      if (!result.ok) return setStatus({ kind: "error", text: result.error });
      const saved_ = { ...post, slug: result.slug, status: next };
      setPost(saved_);
      setSaved(JSON.stringify(saved_));
      setStatus({ kind: "ok", text: message });
      if (result.slug !== original) router.replace(`/blog/${result.slug}`);
    });

  const onPublish = async () => {
    const ok = await confirm({
      title: postStatus === "published" ? "Update the live post?" : "Publish this post?",
      message:
        postStatus === "published"
          ? "Your changes will go live on the website as soon as the site is refreshed or redeployed."
          : "The post will be visible on the website once the site is refreshed or redeployed.",
      confirmLabel: postStatus === "published" ? "Update post" : "Publish",
    });
    if (ok) persist("published", postStatus === "published" ? "Changes saved." : "Published.");
  };

  const onArchive = async () => {
    const ok = await confirm({
      title: "Archive this post?",
      message: "It will be removed from the website but kept here, so you can restore it later.",
      confirmLabel: "Archive",
      tone: "danger",
    });
    if (ok) persist("archived", "Archived.");
  };

  const onUnpublish = async () => {
    const ok = await confirm({
      title: "Move back to drafts?",
      message: "The post will no longer appear on the website until you publish it again.",
      confirmLabel: "Move to drafts",
    });
    if (ok) persist("draft", "Moved to drafts.");
  };

  const uploadCover = async (file: File) => {
    setCoverBusy(true);
    try {
      const body = new FormData();
      body.set("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = (await res.json()) as { src?: string; error?: string };
      if (!res.ok || !data.src) throw new Error(data.error ?? "Upload failed");
      patch({ image: data.src });
    } catch (error) {
      setStatus({ kind: "error", text: error instanceof Error ? error.message : "Upload failed" });
    } finally {
      setCoverBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl pb-24">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/blog" onClick={async (e) => {
          if (!dirty) return;
          e.preventDefault();
          const leave = await confirm({
            title: "Discard unsaved changes?",
            message: "You have edits that have not been saved. If you leave now they will be lost.",
            confirmLabel: "Discard and leave",
            cancelLabel: "Keep editing",
            tone: "danger",
          });
          if (leave) {
            setDirty(false);
            router.push("/blog");
          }
        }} className="text-sm font-semibold text-muted-foreground hover:text-primary">
          ← All posts
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <span role="status" className={`text-sm ${status?.kind === "error" ? "text-destructive" : "text-muted-foreground"}`}>
            {status?.text ?? (dirty ? "Unsaved changes" : original ? "All changes saved" : "")}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
              postStatus === "published"
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : postStatus === "draft"
                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  : "bg-muted text-muted-foreground"
            }`}
          >
            {postStatus}
          </span>
          <button type="button" onClick={() => setPreviewing(true)} className="h-10 cursor-pointer rounded-xl border border-border bg-card px-4 text-sm font-semibold hover:bg-muted">
            Preview
          </button>
          {original && postStatus !== "archived" && (
            <button type="button" onClick={onArchive} disabled={pending} className="h-10 cursor-pointer rounded-xl border border-border bg-card px-4 text-sm font-semibold hover:bg-muted">
              Archive
            </button>
          )}
          {postStatus === "archived" && (
            <button type="button" onClick={() => persist("draft", "Restored as a draft.")} disabled={pending} className="h-10 cursor-pointer rounded-xl border border-border bg-card px-4 text-sm font-semibold hover:bg-muted">
              Restore as draft
            </button>
          )}
          {postStatus === "published" && (
            <button type="button" onClick={onUnpublish} disabled={pending} className="h-10 cursor-pointer rounded-xl border border-border bg-card px-4 text-sm font-semibold hover:bg-muted">
              Unpublish
            </button>
          )}
          {postStatus === "draft" && (
            <button
              type="button"
              onClick={() => persist("draft", "Draft saved.")}
              disabled={!dirty || pending}
              className="h-10 cursor-pointer rounded-xl border border-primary bg-card px-5 text-sm font-bold text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {pending ? "Saving…" : "Save draft"}
            </button>
          )}
          {postStatus !== "archived" && (
            <button
              type="button"
              onClick={onPublish}
              disabled={pending || (postStatus === "published" && !dirty)}
              className="h-10 cursor-pointer rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
            >
              {postStatus === "published" ? "Save changes" : "Publish"}
            </button>
          )}
          {postStatus === "archived" && dirty && (
            <button type="button" onClick={() => persist("archived", "Saved.")} disabled={pending} className="h-10 cursor-pointer rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground">
              Save changes
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <input
            value={post.title}
            onChange={(e) => onTitle(e.target.value)}
            placeholder="Post title"
            aria-label="Post title"
            className="mb-5 w-full border-0 bg-transparent text-3xl font-extrabold tracking-tight outline-none placeholder:text-muted-foreground/50 md:text-4xl"
          />
          <RichEditor
            value={initial.content ?? ""}
            onChange={(content) => patch({ content })}
            onError={(text) => setStatus({ kind: "error", text })}
          />
        </div>

        <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h2 className="mb-4 text-sm font-bold tracking-widest text-muted-foreground uppercase">Cover image</h2>
            <div
              className="flex h-40 items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted bg-cover bg-center text-sm text-muted-foreground"
              style={post.image ? { backgroundImage: `url(/api/media${post.image})` } : undefined}
            >
              {!post.image && "No cover image"}
            </div>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => coverInput.current?.click()} disabled={coverBusy} className="h-9 flex-1 cursor-pointer rounded-lg border border-border bg-card text-xs font-semibold hover:bg-muted">
                {coverBusy ? "Uploading…" : post.image ? "Replace" : "Upload image"}
              </button>
              {post.image && (
                <button type="button" onClick={() => patch({ image: undefined })} className="h-9 cursor-pointer rounded-lg border border-border px-3 text-xs font-semibold text-destructive hover:bg-destructive/10">
                  Remove
                </button>
              )}
            </div>
            <input
              ref={coverInput}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void uploadCover(file);
              }}
            />
          </div>

          <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
            <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase">Details</h2>
            <Field label="Short summary" hint="Shown on the blog list cards.">
              <textarea rows={3} value={post.excerpt} onChange={(e) => patch({ excerpt: e.target.value })} className={`${INPUT} resize-y`} />
            </Field>
            <Field label="Category">
              <input list="blog-categories" value={post.category} onChange={(e) => patch({ category: e.target.value })} className={INPUT} />
              <datalist id="blog-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
            <Field label="Author">
              <input value={post.author} onChange={(e) => patch({ author: e.target.value })} className={INPUT} />
            </Field>
            <Field label="Publish date">
              <input type="date" value={post.date} onChange={(e) => patch({ date: e.target.value })} className={INPUT} />
            </Field>
            <Field label="Page link" hint={`/blog/${post.slug || "…"}`}>
              <input
                value={post.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  patch({ slug: slugify(e.target.value) });
                }}
                className={INPUT}
              />
            </Field>
          </div>
        </aside>
      </div>
      {previewing && (
        <PostPreview
          post={post}
          onClose={() => setPreviewing(false)}
          actions={
            postStatus !== "archived" && (
              <button
                type="button"
                onClick={() => {
                  setPreviewing(false);
                  void onPublish();
                }}
                className="h-9 cursor-pointer rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground"
              >
                {postStatus === "published" ? "Save changes" : "Publish"}
              </button>
            )
          }
        />
      )}
    </div>
  );
}
