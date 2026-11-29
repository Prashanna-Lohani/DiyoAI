import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

import type { PageContent } from "@/content";
import { FadeIn } from "@/components/ui/fade-in";

import { ICONS } from "./icons";

type Solutions = PageContent["solutions"];

function CaseStudy({
  study,
  index,
}: {
  study: Solutions["cases"]["items"][number];
  index: number;
}) {
  return (
    <FadeIn
      delay={index * 0.08}
      className="relative flex h-full min-h-44 cursor-pointer flex-col rounded-2xl border border-primary/15 bg-tint p-5 transition-transform duration-300 hover:-translate-y-1"
    >
      <h4 className="text-h2 font-bold! text-foreground">{study.name}</h4>
      <p className="mt-3 max-w-xs text-sm text-muted-foreground">
        {study.description}
      </p>
      {study.href && (
        <Link
          href={study.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-fit items-center gap-3 border-b after:absolute after:inset-0 after:content-[''] border-primary/60 pt-4 pb-1 text-sm font-semibold text-primary hover:text-foreground"
        >
          {study.linkLabel}
          <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </Link>
      )}
    </FadeIn>
  );
}

export function DashboardFiveLanguageSolutions({
  content,
}: {
  content: Solutions;
}) {
  const { cases } = content;
  return (
    <section
      id="language-solutions"
      className="bg-background py-16 lg:py-24"
      aria-labelledby="language-solutions-heading"
    >
      <div className="mx-auto max-w-312 px-6 md:px-8 lg:px-12">
        <FadeIn className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <span className="mb-6 block text-xs font-bold tracking-widest text-primary uppercase">
              {content.eyebrow}
            </span>
            <h2 id="language-solutions-heading" className="text-display text-foreground">
              {content.heading}
            </h2>
            <p className="mt-3 text-h3 font-semibold text-primary">
              {content.subheading}
            </p>
            <p className="mt-5 max-w-xl text-body-lg text-muted-foreground">
              {content.intro}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {content.overview.map((item, i) => {
              const Icon = ICONS[item.icon] ?? ICONS.message;
              return (
                <FadeIn key={`${item.title}-${i}`} delay={0.1 + i * 0.1} direction="right">
                  <Link
                    href={item.href}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-tint hover:shadow-md"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-5 text-xs font-bold tracking-widest text-primary/30"
                    >
                      0{i + 1}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <strong className="mt-5 block text-base text-foreground">
                      {item.title}
                    </strong>
                    <small className="mt-1 block text-sm text-muted-foreground">
                      {item.subtitle}
                    </small>
                    <span
                      aria-hidden="true"
                      className="mt-5 ml-auto flex h-9 w-9 items-center justify-center rounded-full border border-primary/25 text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                      <FiArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </FadeIn>

        <div className="mt-20">
          <FadeIn className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <span className="mb-6 block text-xs font-bold tracking-widest text-primary uppercase">
                {cases.eyebrow}
              </span>
              <h3 className="text-h1 font-bold! whitespace-pre-line text-foreground">
                {cases.heading}
              </h3>
            </div>
            <p className="max-w-md text-body-lg text-muted-foreground">
              {cases.text}
            </p>
          </FadeIn>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {cases.items.map((study, i) => (
              <CaseStudy key={`${study.name}-${i}`} study={study} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
