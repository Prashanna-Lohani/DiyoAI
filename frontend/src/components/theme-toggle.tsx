"use client";

import { useSyncExternalStore } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const subscribe = (notify: () => void) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
};
const getSnapshot = () => document.documentElement.classList.contains("dark");

/** Switches between light and dark; an override is remembered until it matches the system theme again. */
export function ThemeToggle({ className }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, getSnapshot, () => false);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      // Choosing the same theme as the system goes back to following it.
      if (next === matchMedia("(prefers-color-scheme: dark)").matches) {
        localStorage.removeItem("theme");
      } else {
        localStorage.setItem("theme", next ? "dark" : "light");
      }
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={
        className ??
        "flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
      }
    >
      {dark ? <FiSun className="size-4" /> : <FiMoon className="size-4" />}
    </button>
  );
}
