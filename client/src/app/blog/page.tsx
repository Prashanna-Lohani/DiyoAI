import type { Metadata } from "next";
import Link from "next/link";

import { getBlogPosts } from "@/content/get";
import { PageHeader, SiteShell } from "@/components/site-shell";

import { BlogGrid } from "./blog-grid";

export const metadata: Metadata = { title: "Blog | Diyo AI" };

const PAGE_SIZE = 9;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const allPosts = await getBlogPosts();
  const totalPages = Math.max(1, Math.ceil(allPosts.length / PAGE_SIZE));
  const requested = Number((await searchParams).page);
  const page = Number.isInteger(requested)
    ? Math.min(Math.max(requested, 1), totalPages)
    : 1;
  const posts = allPosts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const pageHref = (n: number) => (n === 1 ? "/blog" : `/blog?page=${n}`);

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Blog"
        title="Ideas and updates from"
        highlight="Diyo AI"
        intro="Product news, guides and stories about speech and language AI."
      />
      <section className="px-6 pb-20 md:px-8 lg:px-12">
        <BlogGrid posts={posts} />

        {totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="mx-auto mt-12 flex max-w-312 items-center justify-center gap-2"
          >
            {page > 1 ? (
              <Link
                href={pageHref(page - 1)}
                className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"
              >
                Previous
              </Link>
            ) : (
              <span className="rounded-lg border border-border px-4 py-2 text-sm opacity-40">
                Previous
              </span>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={pageHref(n)}
                aria-current={n === page ? "page" : undefined}
                className={
                  n === page
                    ? "rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
                    : "rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"
                }
              >
                {n}
              </Link>
            ))}
            {page < totalPages ? (
              <Link
                href={pageHref(page + 1)}
                className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted"
              >
                Next
              </Link>
            ) : (
              <span className="rounded-lg border border-border px-4 py-2 text-sm opacity-40">
                Next
              </span>
            )}
          </nav>
        )}
      </section>
    </SiteShell>
  );
}
