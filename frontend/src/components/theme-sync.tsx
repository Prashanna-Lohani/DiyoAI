"use client";

import { useEffect } from "react";

/**
 * Keeps the site in step with the visitor's system theme while they have not
 * picked one with the toggle. (The first paint is handled by the inline script
 * in layout.tsx.)
 */
export function ThemeSync() {
  useEffect(() => {
    const query = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {}
      if (saved === "dark" || saved === "light") return; // manual choice wins
      document.documentElement.classList.toggle("dark", query.matches);
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return null;
}
