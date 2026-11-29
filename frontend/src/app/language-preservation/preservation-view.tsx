"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";

import type { ImageSource, PreservationPage } from "@/content";
import { NavAnchor } from "@/components/nav-link";
import { cn } from "@/lib/utils";

const RISE = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({
  eyebrow,
  heading,
  text,
}: {
  eyebrow?: string;
  heading?: string;
  text?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
          {eyebrow}
        </span>
      )}
      {heading && (
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          {heading}
        </h2>
      )}
      {text && <p className="mt-3 text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

const BUTTON =
  "inline-flex h-12 items-center justify-center rounded-xl px-7 text-base font-bold transition-transform hover:-translate-y-0.5";

export function PreservationView({
  content,
  image,
}: {
  content: PreservationPage;
  image: ImageSource;
}) {
  const { hero, stats, process, languages, initiatives, cta } = content;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-b from-primary/10 via-background to-background px-6 pt-16 pb-40 md:px-8 lg:px-12 lg:pt-24 lg:pb-56">
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-primary/15 blur-3xl"
        />
        <Image
          src={image}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full object-cover object-bottom select-none sm:h-64 lg:h-auto dark:opacity-[0.12]"
        />
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="relative z-10 mx-auto max-w-312"
        >
          <motion.span
            variants={RISE}
            className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary"
          >
            {hero.eyebrow}
          </motion.span>
          <motion.h1
            variants={RISE}
            className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground md:text-6xl"
          >
            {hero.heading}{" "}
            <span className="text-primary">{hero.headingHighlight}</span>
          </motion.h1>
          <motion.p variants={RISE} className="mt-5 max-w-2xl text-lg text-muted-foreground">
            {hero.intro}
          </motion.p>
          <motion.div variants={RISE} className="mt-8 flex flex-wrap gap-3">
            <NavAnchor
              item={hero.primaryCta}
              className={cn(BUTTON, "bg-primary text-primary-foreground shadow-lg shadow-primary/30")}
            />
            <NavAnchor
              item={hero.secondaryCta}
              className={cn(BUTTON, "border border-border bg-card text-foreground")}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Numbers */}
      {stats.length > 0 && (
        <section className="relative z-10 -mt-12 px-6 md:px-8 lg:px-12">
          <div className="mx-auto grid max-w-312 grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-xl shadow-primary/10">
                  <div className="text-3xl font-extrabold text-primary md:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Process */}
      <section id="process" className="scroll-mt-24 px-6 py-20 md:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-312">
          <SectionHead {...process} />
          <div className="relative mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div
              aria-hidden="true"
              className="absolute top-7 right-[16%] left-[16%] hidden h-0.5 bg-linear-to-r from-primary/10 via-primary/40 to-primary/10 lg:block"
            />
            {process.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative h-full rounded-3xl border border-border bg-card/90 p-8 pt-12 shadow-lg shadow-primary/5 transition-shadow hover:shadow-2xl hover:shadow-primary/15"
                >
                  <span className="absolute -top-0 left-8 flex size-14 -translate-y-1/2 items-center justify-center rounded-2xl bg-primary text-lg font-extrabold text-primary-foreground shadow-lg shadow-primary/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-bold tracking-widest text-primary uppercase">
                    {step.kicker}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{step.description}</p>
                  <ul className="mt-5 space-y-2">
                    {step.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm text-foreground/85">
                        <FiCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Languages */}
      <section className="bg-linear-to-b from-background to-primary/8 px-6 py-20 md:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-312">
          <SectionHead {...languages} />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {languages.items.map((language, i) => (
              <Reveal key={language.name} delay={(i % 3) * 0.08}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-md shadow-primary/5"
                >
                  <div>
                    <div className="text-lg font-bold text-foreground">{language.name}</div>
                    {language.native && (
                      <div className="text-sm text-muted-foreground">{language.native}</div>
                    )}
                  </div>
                  {language.status && (
                    <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {language.status}
                    </span>
                  )}
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="px-6 py-20 md:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-312">
          <SectionHead {...initiatives} />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {initiatives.items.map((item, i) => (
              <Reveal key={item.name} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative flex h-full min-h-72 flex-col overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-xl shadow-primary/25"
                >
                  <Image
                    src={image}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full object-cover object-bottom opacity-20 mix-blend-luminosity select-none"
                  />
                  <div className="relative z-10 flex flex-1 flex-col">
                    <h3 className="text-2xl font-extrabold">{item.name}</h3>
                    <p className="mt-3 max-w-md text-primary-foreground/85">{item.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <NavAnchor
                      item={item.link}
                      className="mt-auto pt-8 text-sm font-bold underline-offset-4 hover:underline"
                    />
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-6 pb-20 md:px-8 lg:px-12 lg:pb-28">
        <Reveal className="relative mx-auto max-w-312 overflow-hidden rounded-3xl border border-primary/20 bg-linear-to-br from-primary/15 via-card to-primary/5 p-10 text-center md:p-16">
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
    </>
  );
}
