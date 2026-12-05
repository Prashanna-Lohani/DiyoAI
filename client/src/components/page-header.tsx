"use client";

import { motion } from "framer-motion";

const RISE = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

/** Animated hero used at the top of inner pages (blog, contact). */
export function PageHeader({
  eyebrow,
  title,
  highlight,
  intro,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  intro?: string;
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
          className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground md:text-5xl"
        >
          {title}
          {highlight && <span className="text-primary"> {highlight}</span>}
        </motion.h1>
        {intro && (
          <motion.p variants={RISE} className="mt-4 max-w-2xl text-lg text-muted-foreground">
            {intro}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
