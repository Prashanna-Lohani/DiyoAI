"use client";

import { useEffect, useRef, useState } from "react";

import { motion } from "framer-motion";

import { FadeIn } from "@/components/ui/fade-in";
import type { PageContent } from "@/content";
import { cn } from "@/lib/utils";

type Milestones = PageContent["milestones"];

// Light: pastel card with a dark number. Dark: translucent tinted card with a
// light number and a thin matching border, so both stay readable.
const CARD_TONES = [
  "bg-blue-50 text-blue-700 dark:border dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-blue-300",
  "bg-emerald-50 text-emerald-700 dark:border dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300",
  "bg-sky-50 text-sky-700 dark:border dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-sky-300",
  "bg-indigo-50 text-indigo-700 dark:border dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300",
  "bg-teal-50 text-teal-700 dark:border dark:border-teal-400/25 dark:bg-teal-500/15 dark:text-teal-300",
];

function useInView<T extends HTMLElement>(threshold = 0.4) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function useCounter(value: number, start: boolean) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 1800;
    let startTime: number | null = null;
    let frame: number;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setDisplay(value * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(step);
      else setDisplay(value);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return display;
}

function StatCard({
  milestone,
  tone,
  inView,
  index,
}: {
  milestone: Milestones["items"][number];
  tone: string;
  inView: boolean;
  index: number;
}) {
  const display = useCounter(milestone.value, inView);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.09, ease: "easeOut" }}
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-2xl px-4 py-8 text-center transition-transform duration-300 hover:-translate-y-1",
        tone,
      )}
    >
      <span className="text-h1">
        {milestone.prefix}
        {display.toFixed(milestone.decimals ?? 0)}
        {milestone.suffix}
      </span>
      <span className="text-sm text-foreground/70 dark:text-foreground/85">{milestone.label}</span>
    </motion.div>
  );
}

export function DashboardFiveMilestones({
  content,
}: {
  content: Milestones;
}) {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section ref={ref} id="milestones" className="bg-background py-16 lg:py-24">
      <FadeIn className="mx-auto max-w-312 px-6 text-center md:px-8 lg:px-12">
        <h2 className="text-h1 text-foreground">
          {content.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-body-lg text-muted-foreground">
          {content.description}
        </p>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {content.items.map((milestone, i) => (
            <StatCard
              key={`${milestone.label}-${i}`}
              milestone={milestone}
              tone={CARD_TONES[i % CARD_TONES.length]}
              inView={inView}
              index={i}
            />
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
