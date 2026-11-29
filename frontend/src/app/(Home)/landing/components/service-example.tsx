"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";

import type { PageContent } from "@/content";
import { cn } from "@/lib/utils";

type Services = PageContent["services"];

function ExampleValue({ value, lang }: { value: string; lang?: string }) {
  if (value === "wave") {
    return (
      <span
        role="img"
        aria-label="Illustration of a speech waveform"
        className="mx-auto flex h-16 w-full max-w-56 items-center justify-center gap-1"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="block w-1.5 rounded-full bg-primary"
            style={{
              height: `${[30, 60, 90, 45, 75][i % 5]}%`,
            }}
          />
        ))}
      </span>
    );
  }
  return (
    <span className="block w-full" lang={lang}>
      {value}
    </span>
  );
}

export type Choice = Services["choices"][number];

export function ExampleBody({
  choice,
  compact,
}: {
  choice: Choice;
  compact?: boolean;
}) {
  const size = compact ? "text-h3" : "text-h2";
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 py-6 text-center">
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-xs tracking-widest text-muted-foreground uppercase"
      >
        {choice.example.label}
      </motion.span>
      <motion.span
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className={cn(
          "w-full text-balance text-primary",
          choice.example.source.length <= 45
            ? "lg:whitespace-nowrap"
            : "line-clamp-3 px-2 text-h3 leading-[1.7]",
          choice.example.source.length <= 45 && size,
        )}
        lang={choice.example.sourceLang}
      >
        <ExampleValue
          value={choice.example.source}
          lang={choice.example.sourceLang}
        />
      </motion.span>
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.25 }}
        className="text-2xl text-primary"
      >
        ↓
      </motion.span>
      <motion.strong
        initial={{ opacity: 0, x: 14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className={cn(
          "w-full text-balance text-foreground",
          choice.example.output.length <= 45
            ? "lg:whitespace-nowrap"
            : "line-clamp-3 px-2 text-h3 leading-[1.7]",
          choice.example.output.length <= 45 && size,
        )}
      >
        <ExampleValue value={choice.example.output} />
      </motion.strong>
      {choice.example.roman && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-xs tracking-widest text-primary uppercase">
            {choice.example.romanLabel}
          </span>
          <span className="text-sm text-foreground/80">
            {choice.example.roman}
          </span>
        </motion.span>
      )}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.55 }}
        className="max-w-64 text-sm text-muted-foreground"
      >
        {choice.example.caption}
      </motion.span>
    </div>
  );
}

export const GRID_BG: CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, transparent calc(100% - 1px), rgba(36,115,204,0.06) 1px), linear-gradient(transparent calc(100% - 1px), rgba(36,115,204,0.06) 1px)",
  backgroundSize: "32px 32px",
};
