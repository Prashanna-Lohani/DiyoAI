"use client";

import { useEffect } from "react";

const SIX_HOURS = 6 * 60 * 60 * 1000;

/** Counts one view when a post page is opened (once per browser every few hours). */
export function ViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `blog-viewed:${slug}`;
    try {
      if (Date.now() - Number(localStorage.getItem(key) ?? 0) < SIX_HOURS) return;
      localStorage.setItem(key, String(Date.now()));
    } catch {
      // Storage blocked: count the view anyway.
    }
    fetch("/api/blog-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
      keepalive: true,
    }).catch(() => undefined);
  }, [slug]);

  return null;
}
