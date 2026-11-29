import type { ReactNode } from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

import type { NavItem } from "@/content";

/** External when flagged (or, with no flag, when the href is an absolute URL). */
export function isExternalNav(item: Pick<NavItem, "href" | "externalLink" | "internalLink">) {
  if (item.externalLink) return true;
  if (item.internalLink) return false;
  return /^(https?:)?\/\//i.test(item.href ?? "");
}

/**
 * Renders a nav entry as a same-tab Next link, or as a new-tab anchor with a
 * link icon when it is external. Content is passed as children so each caller
 * keeps its own styling.
 */
export function NavAnchor({
  item,
  className,
  onClick,
  spread,
  children,
}: {
  item: NavItem;
  className?: string;
  onClick?: () => void;
  /** Pushes the external-link icon to the far end of the row (dropdowns). */
  spread?: boolean;
  children?: ReactNode;
}) {
  const href = item.href ?? "#";
  const body = children ?? item.label;

  if (isExternalNav(item)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        <span
          className={
            spread
              ? "flex w-full items-center justify-between gap-6"
              : "inline-flex items-center gap-2"
          }
        >
          {body}
          <FiArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-label="Opens in a new tab" />
        </span>
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {body}
    </Link>
  );
}
