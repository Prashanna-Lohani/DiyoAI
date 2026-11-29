"use client";

import { motion } from "framer-motion";

import {
  CHANGE_LABELS,
  CHANGE_ORDER,
  formatReleaseDate,
  type ChangeType,
  type Release,
} from "@/content/docs";
import { cn } from "@/lib/utils";

const BADGE: Record<ChangeType, string> = {
  added: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
  changed: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
  fixed: "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
  deprecated: "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300",
  removed: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300",
  breaking: "bg-red-600 text-white",
};

/** One release: summary, optional migration steps and changes grouped by type. */
export function ReleaseNotes({
  release,
  heading = "h2",
  isLatest,
}: {
  release: Release;
  heading?: "h1" | "h2";
  isLatest?: boolean;
}) {
  const Heading = heading;
  const groups = CHANGE_ORDER.map((type) => ({
    type,
    changes: release.changes.filter((c) => c.type === type),
  })).filter((g) => g.changes.length > 0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="rounded-3xl border border-border bg-card/90 p-6 shadow-lg shadow-primary/5 md:p-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <Heading className="text-2xl font-extrabold text-foreground">
          v{release.version}
        </Heading>
        {isLatest && (
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
            Latest
          </span>
        )}
        <span className="text-sm text-muted-foreground">
          {formatReleaseDate(release.date)}
        </span>
      </div>
      <p className="mt-3 text-muted-foreground">{release.summary}</p>

      {release.migration && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 dark:border-red-500/30 dark:bg-red-500/10">
          <h3 className="text-sm font-bold text-red-700 dark:text-red-300">Migration guide</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-red-900/80 dark:text-red-100/80">
            {release.migration.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      <div className="mt-6 space-y-6">
        {groups.map(({ type, changes }) => (
          <div key={type}>
            <span
              className={cn(
                "inline-block rounded-full px-3 py-1 text-xs font-bold",
                BADGE[type],
              )}
            >
              {CHANGE_LABELS[type]}
            </span>
            <ul className="mt-3 divide-y divide-border">
              {changes.map((change) => (
                <li key={change.text} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-4">
                  <span className="w-36 shrink-0 text-sm font-semibold text-foreground">
                    {change.area}
                  </span>
                  <span className="text-sm text-muted-foreground">{change.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.article>
  );
}
