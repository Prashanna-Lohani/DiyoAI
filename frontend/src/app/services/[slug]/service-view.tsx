"use client";

import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";

import type { PageContent } from "@/content";
import { DetailHero, Reveal } from "@/components/detail-hero";
import {
  ExampleBody,
  GRID_BG,
  type Choice,
} from "@/app/(Home)/landing/components/service-example";
import { cn } from "@/lib/utils";

type Services = PageContent["services"];

const BUTTON =
  "inline-flex h-12 items-center justify-center rounded-xl px-7 text-base font-bold transition-transform hover:-translate-y-0.5";

export function ServiceView({
  choice,
  panelLabel,
  panelGlyph,
  access,
  steps,
  useCases,
  others,
}: {
  choice: Choice;
  panelLabel: string;
  panelGlyph: string;
  access: Services["access"];
  steps: { title: string; text: string }[];
  useCases: string[];
  others: { title: string; description: string; href: string }[];
}) {
  return (
    <>
      <DetailHero eyebrow="Language Services" title={choice.title} intro={choice.description}>
        <Link href="/contact" className={cn(BUTTON, "bg-primary text-primary-foreground shadow-lg shadow-primary/30")}>
          Talk to us
        </Link>
        <Link href="/developers" className={cn(BUTTON, "border border-border bg-card text-foreground")}>
          Developer docs
        </Link>
      </DetailHero>

      {/* Example + how it works */}
      <section className="px-6 pb-20 md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-312 grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <Reveal>
            <div
              className="relative flex min-h-[420px] flex-col rounded-3xl border border-primary/15 bg-tint p-6 shadow-xl shadow-primary/10"
              style={GRID_BG}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-primary">
                <span>{panelLabel}</span>
                <span>{panelGlyph}</span>
              </div>
              <ExampleBody choice={choice} />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-2xl font-extrabold text-foreground">How it works</h2>
            <ol className="mt-6 space-y-5">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span>
                    <strong className="block text-foreground">{step.title}</strong>
                    <span className="mt-1 block text-sm text-muted-foreground">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Use cases */}
      <section className="bg-linear-to-b from-background to-primary/8 px-6 py-20 md:px-8 lg:px-12">
        <div className="mx-auto max-w-312">
          <Reveal>
            <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">Where it is used</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map((useCase, i) => (
              <Reveal key={useCase} delay={i * 0.08}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-md shadow-primary/5">
                  <FiCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="font-medium text-foreground">{useCase}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-12 rounded-3xl border-t-4 border-primary bg-tint p-8">
            <span className="text-[0.65rem] font-bold tracking-widest text-primary uppercase">
              {access.eyebrow}
            </span>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <h3 className="text-lg font-bold text-foreground">{access.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{access.intro}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">{access.platformTitle}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{access.platformText}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">{access.apiTitle}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{access.apiText}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="px-6 py-20 md:px-8 lg:px-12">
        <div className="mx-auto max-w-312">
          <Reveal>
            <h2 className="text-2xl font-extrabold text-foreground">Other language services</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {others.map((other, i) => (
              <Reveal key={other.href} delay={i * 0.08}>
                <Link
                  href={other.href}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <strong className="text-lg text-foreground">{other.title}</strong>
                  <span className="mt-2 flex-1 text-sm text-muted-foreground">{other.description}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Learn more <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
