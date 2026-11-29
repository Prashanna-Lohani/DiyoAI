"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";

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

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-card/85 backdrop-blur-xl">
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

        <nav className="hidden items-center gap-5 lg:flex">
          {nav.map((item) =>
            item.items ? (
              <div
                key={item.label}
                className="group relative"
                data-open={openMenu === item.label}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={openMenu === item.label}
                  onClick={() =>
                    setOpenMenu((prev) => (prev === item.label ? null : item.label))
                  }
                  className="flex cursor-pointer items-center gap-1 py-6 text-sm text-muted-foreground transition-colors hover:text-foreground group-data-[open=true]:text-foreground"
                >
                  {item.label}
                  <FiChevronDown className="size-3 transition-transform group-hover:rotate-180 group-data-[open=true]:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full min-w-56 translate-y-1 rounded-xl border border-border/60 bg-card p-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-data-[open=true]:visible group-data-[open=true]:translate-y-0 group-data-[open=true]:opacity-100">
                  {item.items.map((sub) => (
                    <NavAnchor
                      key={sub.label}
                      item={sub}
                      spread
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    />
                  ))}
                </div>
              </div>
            ) : (
              <NavAnchor
                key={item.label}
                item={item}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              />
            ),
          )}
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
