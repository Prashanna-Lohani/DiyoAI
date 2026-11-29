import { notFound } from "next/navigation";

import type { BlogPost } from "@client/content/blog";

import { getPosts } from "@/lib/posts";

import { PostEditor } from "./post-editor";

export const dynamic = "force-dynamic";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default async function EditPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = await getPosts();
  const categories = [...new Set(posts.map((p) => p.category).filter(Boolean))];

  if (slug === "new") {
    const blank: BlogPost = {
      slug: "",
      title: "",
      status: "draft",
      excerpt: "",
      category: "",
      author: "",
      date: new Date().toISOString().slice(0, 10),
      content: "",
    };
    return <PostEditor original={null} initial={blank} categories={categories} />;
  }

  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  // Older posts only have plain paragraphs; show them as editable rich text.
  const content = post.content ?? (post.body ?? []).map((p) => `<p>${escape(p)}</p>`).join("");
  return <PostEditor original={post.slug} initial={{ ...post, status: post.status ?? "published", content }} categories={categories} />;
}
