"use client";

import Link from "next/link";
import { FiArrowRight, FiCheck, FiChevronDown } from "react-icons/fi";

import type { PageContent } from "@/content";
import type { SolutionPage } from "@/content/solutions-pages";
import { DetailHero, Reveal } from "@/components/detail-hero";
import { ConversationalAIDemo } from "@/app/(Home)/landing/components/conversational-ai-demo";
import { AgentFlow, CallingCard } from "@/app/(Home)/landing/components/solution-blocks";
import { NavAnchor } from "@/components/nav-link";
import { cn } from "@/lib/utils";

const BUTTON =
  "inline-flex h-12 items-center justify-center rounded-xl px-7 text-base font-bold transition-transform hover:-translate-y-0.5";

function Heading({ heading, text }: { heading: string; text?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">{heading}</h2>
      {text && <p className="mt-3 text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

export function SolutionView({
  page,
  solutions,
  others,
}: {
  page: SolutionPage;
  solutions: PageContent["solutions"];
  others: { title: string; intro: string; href: string }[];
}) {
  const { overview, features, steps, useCases, conversation, inAction, trustedBy, faq, cta } = page;

  return (
    <>
      <DetailHero eyebrow={page.eyebrow} title={page.title} intro={page.intro}>
        {page.badge && (
          <span className="inline-flex h-12 items-center rounded-xl border border-primary/30 bg-card/70 px-5 text-sm font-medium text-primary">
            {page.badge}
          </span>
        )}
        {page.primaryCta && (
          <NavAnchor
            item={page.primaryCta}
            className={cn(BUTTON, "bg-primary text-primary-foreground shadow-lg shadow-primary/30")}
          />
        )}
        {page.secondaryCta && (
          <NavAnchor
            item={page.secondaryCta}
            className={cn(BUTTON, "border border-border bg-card text-foreground")}
          />
        )}
      </DetailHero>

      {/* Illustration + overview */}
      <section className="px-6 pb-20 md:px-8 lg:px-12">
        <div className="mx-auto grid max-w-312 grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <Reveal className="rounded-3xl border border-primary/15 bg-linear-to-br from-tint-2 to-tint p-6 shadow-xl shadow-primary/10 md:p-8">
            {page.demo === "conversational" && (
              <ConversationalAIDemo content={solutions.conversational} />
            )}
            {page.demo === "agents" && <AgentFlow agents={solutions.agents} />}
            {page.demo === "calling" && <CallingCard calling={solutions.calling} />}
          </Reveal>
          {overview && (
            <Reveal delay={0.1} className="self-center">
              <h2 className="text-2xl font-extrabold text-foreground md:text-3xl">{overview.heading}</h2>
              <p className="mt-3 text-muted-foreground">{overview.text}</p>
              <ul className="mt-6 space-y-3">
                {overview.points.map((point) => (
                  <li key={point} className="flex gap-3 text-foreground/90">
                    <FiCheck className="mt-1 size-4 shrink-0 text-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* Features */}
      {features && features.items.length > 0 && (
        <section className="bg-linear-to-b from-background to-primary/8 px-6 py-20 md:px-8 lg:px-12">
          <div className="mx-auto max-w-312">
            <Heading heading={features.heading} text={features.text} />
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.items.map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) * 0.1}>
                  <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-md shadow-primary/5 transition-all hover:-translate-y-1 hover:shadow-lg">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <FiCheck className="size-5" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Steps */}
      {steps && steps.items.length > 0 && (
        <section className="px-6 py-20 md:px-8 lg:px-12">
          <div className="mx-auto max-w-312">
            <Heading heading={steps.heading} text={steps.text} />
            <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
              {steps.items.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.1}>
                  <li className="relative h-full list-none rounded-2xl border border-border bg-card p-6 pt-10 shadow-md shadow-primary/5">
                    <span className="absolute top-0 left-6 flex size-12 -translate-y-1/2 items-center justify-center rounded-xl bg-primary text-base font-extrabold text-primary-foreground shadow-lg shadow-primary/30">
                      {i + 1}
                    </span>
                    <strong className="block text-foreground">{step.title}</strong>
                    <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Conversation example */}
      {conversation && conversation.messages.length > 0 && (
        <section className="px-6 pb-20 md:px-8 lg:px-12">
          <div className="mx-auto grid max-w-312 grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <Heading heading={conversation.heading} text={conversation.text} />
            <Reveal delay={0.1} className="rounded-3xl border border-primary/15 bg-tint p-6 shadow-xl shadow-primary/10">
              {conversation.context && (
                <span className="mb-4 block text-xs font-semibold text-primary">{conversation.context}</span>
              )}
              <div className="flex flex-col gap-3">
                {conversation.messages.map((message, i) => (
                  <div
                    key={i}
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                      message.from === "user"
                        ? "self-end rounded-br-sm bg-primary text-primary-foreground"
                        : "self-start rounded-bl-sm border border-border bg-card text-foreground",
                    )}
                  >
                    {message.text}
                  </div>
                ))}
              </div>
              {conversation.note && (
                <p className="mt-4 rounded-full bg-card px-3 py-1.5 text-xs text-muted-foreground">
                  {conversation.note}
                </p>
              )}
            </Reveal>
          </div>
        </section>
      )}

      {/* Use cases */}
      {useCases && useCases.items.length > 0 && (
        <section className="bg-linear-to-b from-background to-primary/8 px-6 py-20 md:px-8 lg:px-12">
          <div className="mx-auto max-w-312">
            <Heading heading={useCases.heading} text={useCases.text} />
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {useCases.items.map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) * 0.08}>
                  <div className="h-full rounded-2xl border border-border bg-card p-5 shadow-md shadow-primary/5">
                    <strong className="text-foreground">{item.title}</strong>
                    <p className="mt-1.5 text-sm text-muted-foreground">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* In action */}
      {inAction && inAction.items.length > 0 && (
        <section id="in-action" className="scroll-mt-24 px-6 py-20 md:px-8 lg:px-12">
          <div className="mx-auto max-w-312">
            <Heading heading={inAction.heading} text={inAction.text} />
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {inAction.items.map((item, i) => (
                <Reveal key={item.name} delay={i * 0.1}>
                  <div className="flex h-full flex-col rounded-3xl bg-primary p-7 text-primary-foreground shadow-xl shadow-primary/25">
                    <h3 className="text-2xl font-extrabold">{item.name}</h3>
                    <p className="mt-3 flex-1 text-sm text-primary-foreground/85">{item.description}</p>
                    <NavAnchor
                      item={item.link}
                      spread
                      className="mt-6 border-t border-white/25 pt-4 text-sm font-bold hover:underline"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trusted by */}
      {trustedBy && trustedBy.names.length > 0 && (
        <section className="px-6 pb-20 md:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-312 text-center">
            <h2 className="text-sm font-bold tracking-widest text-muted-foreground uppercase">
              {trustedBy.heading}
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {trustedBy.names.map((name) => (
                <span key={name} className="rounded-full border border-border bg-card px-5 py-2 text-sm font-medium text-foreground">
                  {name}
                </span>
              ))}
            </div>
          </Reveal>
        </section>
      )}

      {/* FAQ */}
      {faq && faq.length > 0 && (
        <section className="bg-linear-to-b from-background to-primary/8 px-6 py-20 md:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl">
            <Heading heading="Frequently asked questions" />
            <div className="mt-8 space-y-3">
              {faq.map((item) => (
                <Reveal key={item.question}>
                  <details className="group rounded-2xl border border-border bg-card p-5 shadow-sm open:shadow-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
                      {item.question}
                      <FiChevronDown className="size-4 shrink-0 text-primary transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-sm text-muted-foreground">{item.answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      {cta && (
        <section className="px-6 py-20 md:px-8 lg:px-12">
          <Reveal className="mx-auto max-w-312 rounded-3xl border border-primary/20 bg-linear-to-br from-primary/15 via-card to-primary/5 p-10 text-center md:p-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              {cta.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{cta.text}</p>
            <NavAnchor
              item={cta.button}
              className={cn(BUTTON, "mt-8 bg-primary text-primary-foreground shadow-lg shadow-primary/30")}
            />
          </Reveal>
        </section>
      )}

      {/* Other solutions */}
      <section className="px-6 pb-20 md:px-8 lg:px-12">
        <div className="mx-auto max-w-312">
          <Heading heading="Other solutions" />
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {others.map((other, i) => (
              <Reveal key={other.href} delay={i * 0.08}>
                <Link
                  href={other.href}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <strong className="text-lg text-foreground">{other.title}</strong>
                  <span className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">{other.intro}</span>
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
