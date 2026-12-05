import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";

import { formatDate } from "@/content/blog";
import { cleanHtml } from "@/lib/sanitize-html";
import { getBlogPost, getBlogPosts } from "@/content/get";
import { SiteShell } from "@/components/site-shell";

import { RelatedCarousel } from "../related-carousel";
import { HotBadge, ViewCount } from "../post-stats";
import { ViewTracker } from "../view-tracker";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getBlogPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPost((await params).slug);
  return post
    ? { title: `${post.title} | Diyo AI`, description: post.excerpt }
    : {};
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogPost((await params).slug);
  if (!post) notFound();

  const related = (await getBlogPosts()).filter((p) => p.slug !== post.slug).slice(0, 8);

  return (
    <SiteShell>
      <article className="px-6 py-14 md:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <FiArrowLeft /> All posts
          </Link>
          <span className="mt-8 block text-xs font-bold tracking-widest text-primary uppercase">
            {post.category}
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span>
              {post.author ? `${post.author} · ` : ""}
              {formatDate(post.date)}
            </span>
            <ViewCount views={post.views} />
            {post.hot ? <HotBadge /> : null}
          </div>
          <ViewTracker slug={post.slug} />
          {post.image ? (
            <div className="relative mt-8 h-64 w-full overflow-hidden rounded-2xl md:h-105">
              <Image
                src={post.image}
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="mt-8 h-64 w-full rounded-2xl bg-linear-to-br md:h-105 from-[#2473cc] to-[#6fb1f5]"
            />
          )}
          {post.content ? (
            <div
              className="blog-content mt-10"
              dangerouslySetInnerHTML={{ __html: cleanHtml(post.content) }}
            />
          ) : (
            <div className="mt-10 space-y-6 text-lg leading-8 text-foreground/85">
              {(post.body ?? []).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          )}
        </div>
      </article>

      <section className="border-t border-border bg-linear-to-b from-background to-primary/8 px-6 py-14 md:px-8 lg:px-12">
        <div className="mx-auto max-w-312">
          <RelatedCarousel posts={related} />
        </div>
      </section>
    </SiteShell>
  );
}
