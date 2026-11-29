"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

const RISE = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

/** Animated hero for the service and solution detail pages. */
export function DetailHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-primary/10 via-background to-background px-6 py-16 md:px-8 lg:px-12 lg:py-24">
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-primary/15 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-0 size-96 rounded-full bg-primary/10 blur-3xl"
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
          {eyebrow}
        </motion.span>
        <motion.h1
          variants={RISE}
          className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-primary md:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p variants={RISE} className="mt-5 max-w-2xl text-lg text-muted-foreground">
          {intro}
        </motion.p>
        {children && (
          <motion.div variants={RISE} className="mt-8 flex flex-wrap gap-3">
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

export function Reveal({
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
