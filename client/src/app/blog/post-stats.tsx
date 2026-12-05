import { FaFire } from "react-icons/fa";
import { FiEye } from "react-icons/fi";

/** 1,234 -> "1.2k" */
export function formatViews(views: number) {
  if (views < 1000) return String(views);
  return `${(views / 1000).toFixed(views < 10000 ? 1 : 0).replace(/\.0$/, "")}k`;
}

/** Orange glow around a hot post's card; the normal card style otherwise. */
export const cardClasses = (hot?: boolean) =>
  `group flex h-full flex-col overflow-hidden rounded-3xl border bg-card/90 shadow-lg transition-shadow duration-300 ${
    hot
      ? "border-orange-400/70 shadow-orange-500/20 ring-1 ring-orange-400/40 hover:shadow-2xl hover:shadow-orange-500/30"
      : "border-border shadow-primary/5 hover:shadow-2xl hover:shadow-primary/20"
  }`;

export function HotBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-linear-to-r from-orange-500 to-rose-500 px-3 py-1 text-xs font-extrabold tracking-wide text-white uppercase shadow-lg shadow-orange-500/40 ${className}`}
    >
      <FaFire aria-hidden="true" className="size-3 animate-pulse" /> Hot
    </span>
  );
}

export function ViewCount({ views, className = "" }: { views?: number; className?: string }) {
  if (views === undefined) return null;
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} title={`${views.toLocaleString("en-US")} views`}>
      <FiEye aria-hidden="true" className="size-3.5" />
      {formatViews(views)} {views === 1 ? "view" : "views"}
    </span>
  );
}
