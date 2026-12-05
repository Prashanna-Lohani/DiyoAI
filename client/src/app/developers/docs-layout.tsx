import type { ReactNode } from "react";
import Link from "next/link";

import { getReleases } from "@/content/get";
import { cn } from "@/lib/utils";

/** Two-column docs frame: version list on the left, content on the right. */
export async function DocsLayout({
  current,
  children,
}: {
  /** Version being viewed, or undefined on the overview page. */
  current?: string;
  children: ReactNode;
}) {
  const releases = await getReleases();
  const latest = releases[0];
  const linkClass = (active: boolean) =>
    cn(
      "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
      active
        ? "bg-primary/10 font-semibold text-primary"
        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
    );

  return (
    <section className="px-6 pb-20 md:px-8 lg:px-12">
      <div className="mx-auto grid max-w-312 grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="Documentation" className="flex flex-col gap-1">
            <Link href="/developers" className={linkClass(!current)}>
              Overview
            </Link>
            <span className="mt-4 mb-1 px-3 text-xs font-bold tracking-widest text-muted-foreground uppercase">
              Versions
            </span>
            {/* Horizontal scroller on small screens, vertical list on desktop */}
            <div className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
              {releases.map((release) => (
                <Link
                  key={release.version}
                  href={`/developers/${release.version}`}
                  aria-current={release.version === current ? "page" : undefined}
                  className={cn(linkClass(release.version === current), "shrink-0 gap-3")}
                >
                  <span>v{release.version}</span>
                  {release.version === latest?.version && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-[0.65rem] font-bold text-primary-foreground">
                      Latest
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
