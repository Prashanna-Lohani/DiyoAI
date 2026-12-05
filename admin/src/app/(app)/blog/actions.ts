"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

import type { BlogPost, BlogStatus } from "@client/content/blog";
import { cleanHtml } from "@client/lib/sanitize-html";

import { ApiError } from "@/lib/api";
import { createPost, getPosts, slugify, updatePost } from "@/lib/posts";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export type PostResult = { ok: true; slug: string } | { ok: false; error: string };

const STATUSES: BlogStatus[] = ["draft", "published", "archived"];

async function signedIn() {
  return Boolean(await verifySession((await cookies()).get(SESSION_COOKIE)?.value));
}

const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

/**
 * Creates a post (originalSlug null) or updates the one with originalSlug.
 * `input.status` decides whether it is a draft, published or archived.
 */
export async function savePost(originalSlug: string | null, input: BlogPost): Promise<PostResult> {
  if (!(await signedIn())) return { ok: false, error: "You are signed out. Please sign in again." };

  const status: BlogStatus = STATUSES.includes(input.status as BlogStatus) ? (input.status as BlogStatus) : "draft";
  const title = clean(input.title, 200);
  // A draft can be saved half-written; publishing needs the basics.
  if (!title) return { ok: false, error: "Please add a title." };
  const content = cleanHtml(String(input.content ?? ""));
  if (status === "published" && !content.replace(/<[^>]*>/g, "").trim() && !content.includes("<img")) {
    return { ok: false, error: "Please write something before publishing." };
  }

  const posts = await getPosts();
  const slug = slugify(clean(input.slug, 100) || title);
  if (!slug) return { ok: false, error: "Please use letters or numbers in the title or link." };
  if (posts.some((p) => p.slug === slug && p.slug !== originalSlug)) {
    return { ok: false, error: `Another post already uses the link "${slug}". Change the link or the title.` };
  }

  const post: BlogPost = {
    slug,
    title,
    status,
    excerpt: clean(input.excerpt, 400),
    category: clean(input.category, 60) || "General",
    author: clean(input.author, 80),
    date: /^\d{4}-\d{2}-\d{2}$/.test(input.date) ? input.date : new Date().toISOString().slice(0, 10),
    ...(input.image ? { image: clean(input.image, 300) } : {}),
    content,
  };

  try {
    if (originalSlug) await updatePost(originalSlug, post);
    else await createPost(post);
  } catch (error) {
    return { ok: false, error: error instanceof ApiError ? error.message : "Could not save the post." };
  }
  revalidatePath("/blog");
  return { ok: true, slug };
}
