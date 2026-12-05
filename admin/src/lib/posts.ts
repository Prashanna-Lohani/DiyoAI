import { BLOG_POSTS, type BlogPost } from "@client/content/blog";

import { api } from "./api";

/** Starter posts from the website's code. Older ones have no status, which means published. */
const starterPosts = (): BlogPost[] => BLOG_POSTS.map((post) => ({ ...post, status: post.status ?? "published" }));

/** Every post, drafts and archived included. Until the first save, the starter posts are shown. */
export async function getPosts(): Promise<BlogPost[]> {
  const posts = await api<BlogPost[]>("/posts/");
  return posts.length > 0 ? posts : starterPosts();
}

/** The first time anything is saved, copy the starter posts into the database. */
async function ensureSeeded() {
  if ((await api<BlogPost[]>("/posts/")).length === 0) {
    await api("/posts/bulk/", { method: "POST", json: { posts: starterPosts() } });
  }
}

export async function createPost(post: BlogPost) {
  await ensureSeeded();
  await api("/posts/", { method: "POST", json: post });
}

export async function updatePost(originalSlug: string, post: BlogPost) {
  await ensureSeeded();
  await api(`/posts/${encodeURIComponent(originalSlug)}/`, { method: "PUT", json: post });
}

export { slugify } from "./slug";
