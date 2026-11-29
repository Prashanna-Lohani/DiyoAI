import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import { FadeIn } from "@/components/ui/fade-in";
import type { PageContent } from "@/content";
import { SERVICE_PAGES } from "@/content/services-pages";

type Services = PageContent["services"];

/** Compact overview; the detailed content lives on each /services/[slug] page. */
export function DashboardFiveLanguageServices({
  content,
}: {
  content: Services;
}) {
  return (
    <section id="services" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-312 px-6 md:px-8 lg:px-12">
        <FadeIn className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <h2 className="text-display text-foreground">
            {content.heading}{" "}
            <span className="text-primary">{content.headingHighlight}</span>
          </h2>
          <p className="text-body-lg text-muted-foreground">{content.intro}</p>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.choices.map((choice, i) => {
            const page = SERVICE_PAGES.find((p) => p.id === choice.id);
            return (
              <FadeIn key={choice.id} delay={i * 0.08}>
                <Link
                  href={page ? `/services/${page.slug}` : "#"}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-tint hover:shadow-md"
                >
                  <span className="text-xs font-bold tracking-widest text-primary/50">
                    {choice.no}
                  </span>
                  <strong className="mt-3 block text-h3 text-foreground">
                    {choice.title}
                  </strong>
                  <span className="mt-2 block flex-1 text-sm text-muted-foreground">
                    {choice.description}
                  </span>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Learn more
                    <FiArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
