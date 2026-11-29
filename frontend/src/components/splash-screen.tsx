"use client";

import { useEffect, useState } from "react";

import { LogoLoader } from "./logo-loader";

const MIN_VISIBLE_MS = 1600;
const FADE_MS = 500;

/** Full-screen intro shown on the first visit of a browser session. */
export function SplashScreen() {
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const timers: ReturnType<typeof setTimeout>[] = [];

    const finish = () => {
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - start));
      timers.push(
        setTimeout(() => {
          setLeaving(true);
          try {
            sessionStorage.setItem("splashSeen", "1");
          } catch {}
          timers.push(setTimeout(() => setDone(true), FADE_MS));
        }, wait),
      );
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", finish);
    };
  }, []);

  if (done) return null;

  return (
    <div
      data-splash-screen
      style={{ transitionDuration: `${FADE_MS}ms` }}
      className={`splash-screen fixed inset-0 z-100 flex items-center justify-center bg-background transition-opacity ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <LogoLoader />
    </div>
  );
}
