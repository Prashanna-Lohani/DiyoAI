"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";

import type { ImageSource, Link as LinkItem, NavItem } from "@/content";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { NavAnchor } from "@/components/nav-link";

export function DashboardFiveNavbar({
  logo,
  logoDark,
  nav,
  cta,
}: {
  logo: ImageSource;
  logoDark?: ImageSource;
  nav: NavItem[];
  cta: LinkItem;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = nav.find((item) => item.label === openMenu && item.items?.length);

  // Keep the panel open briefly while the pointer travels from the label to the panel.
  const open = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 border-b border-border/60 bg-card/85 backdrop-blur-xl"
      onMouseLeave={closeSoon}
    >
      <div className="mx-auto flex h-18 max-w-360 items-center justify-between gap-4 px-6 md:px-8 lg:px-12">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src={logo}
            alt="Diyo.ai"
            className={logoDark ? "h-8 w-auto dark:hidden" : "h-8 w-auto"}
            priority
          />
          {logoDark && (
            <Image
              src={logoDark}
              alt="Diyo.ai"
              className="hidden h-8 w-auto dark:block"
              priority
            />
          )}
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-1 lg:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {nav.map((item) => {
            const hasMenu = Boolean(item.items?.length);
            const label = (
              <>
                {hovered === item.label && (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/10"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                )}
                {item.label}
              </>
            );
            const cls = (on: boolean) =>
              `relative rounded-full px-4 py-2 text-sm transition-colors ${
                on ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`;
            return (
              <div
                key={item.label}
                onMouseEnter={() => {
                  setHovered(item.label);
                  if (hasMenu) open(item.label);
                  else closeSoon();
                }}
              >
                {hasMenu ? (
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={openMenu === item.label}
                    onClick={() => (openMenu === item.label ? setOpenMenu(null) : open(item.label))}
                    className={`${cls(openMenu === item.label)} cursor-pointer`}
                  >
                    {label}
                  </button>
                ) : (
                  <NavAnchor item={item} className={cls(false)}>
                    {label}
                  </NavAnchor>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button
            className="h-12 rounded-xl px-7 text-base font-bold shadow-lg shadow-primary/30"
            render={<Link href="/contact" />}
          >
            {cta.label}
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="text-foreground"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
        </div>
      </div>

      {/* Wide menu panel: opens under the bar, one card per link with a short description */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="mega"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseEnter={() => open(active.label)}
            className="absolute inset-x-0 top-full hidden border-b border-border/60 bg-card shadow-2xl shadow-primary/10 lg:block"
          >
            <div className="mx-auto grid max-w-312 grid-cols-[260px_1fr] gap-10 px-6 py-8 md:px-8 lg:px-12">
              <div>
                <motion.h2
                  key={active.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl font-extrabold tracking-tight text-foreground"
                >
                  {active.label}
                </motion.h2>
                {active.description && (
                  <p className="mt-2 text-sm text-muted-foreground">{active.description}</p>
                )}
                <span aria-hidden="true" className="mt-5 block h-1 w-10 rounded-full bg-primary" />
              </div>
              <div
                key={active.label}
                className={`grid gap-3 ${(active.items?.length ?? 0) > 4 ? "grid-cols-3" : "grid-cols-2"}`}
              >
                {active.items?.map((sub, i) => (
                  <motion.div
                    key={sub.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.25 }}
                  >
                    <NavAnchor
                      item={sub}
                      spread
                      onClick={() => setOpenMenu(null)}
                      className="group/card block h-full rounded-2xl border border-transparent p-4 transition-colors hover:border-primary/25 hover:bg-primary/8"
                    >
                      <span className="block">
                        <strong className="block text-base font-bold text-foreground transition-colors group-hover/card:text-primary">
                          {sub.label}
                        </strong>
                        {sub.description && (
                          <span className="mt-1 block text-sm font-normal text-muted-foreground">
                            {sub.description}
                          </span>
                        )}
                      </span>
                    </NavAnchor>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isOpen && (
        <nav className="flex max-h-[calc(100vh-4.5rem)] flex-col gap-1 overflow-y-auto border-t border-border/60 px-6 py-4 lg:hidden">
          {nav.map((item) => (
            <div key={item.label} className="flex flex-col">
              {item.items ? (
                <span className="px-3 py-2 text-sm font-medium text-foreground">
                  {item.label}
                </span>
              ) : (
                <NavAnchor
                  item={item}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted/60"
                />
              )}
              {item.items?.map((sub) => (
                <NavAnchor
                  key={sub.label}
                  item={sub}
                  spread
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg py-2 pl-8 pr-3 text-sm text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                />
              ))}
            </div>
          ))}
          <Button className="mt-2 w-full rounded-lg" render={<Link href="/contact" />}>
            {cta.label}
          </Button>
        </nav>
      )}
    </header>
  );
}
