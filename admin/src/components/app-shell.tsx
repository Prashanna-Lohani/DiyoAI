"use client";

import { useState, useTransition, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import logo from "@/assets/logo.png";
import logoDark from "@/assets/logo-dark.png";
import { logout } from "@/app/login/actions";

import { useConfirm, useUnsaved } from "./dialogs";
import { ThemeToggle } from "./theme-toggle";

export type NavGroup = { title: string; items: { key: string; label: string; href?: string }[] };

export function AppShell({ groups, children }: { groups: NavGroup[]; children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const confirm = useConfirm();
  const { dirty, setDirty } = useUnsaved();
  const [signingOut, startSignOut] = useTransition();

  /** Warns before leaving a page that has unsaved edits. */
  const guardedNavigate = async (event: React.MouseEvent, href: string) => {
    setOpen(false);
    if (!dirty || href === pathname) return;
    event.preventDefault();
    const leave = await confirm({
      title: "Discard unsaved changes?",
      message: "You have edits that have not been saved. If you leave now they will be lost.",
      confirmLabel: "Discard and leave",
      cancelLabel: "Keep editing",
      tone: "danger",
    });
    if (leave) {
      setDirty(false);
      router.push(href);
    }
  };

  const onLogout = async () => {
    const ok = await confirm({
      title: "Log out?",
      message: dirty
        ? "You have unsaved changes that will be lost. You will need to sign in again to continue."
        : "You will need to sign in again to continue editing.",
      confirmLabel: "Log out",
      tone: dirty ? "danger" : "default",
    });
    if (!ok) return;
    setDirty(false);
    startSignOut(() => logout());
  };

  const item = (href: string, label: string) => {
    const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
    return (
      <Link
        key={href}
        href={href}
        onClick={(event) => guardedNavigate(event, href)}
        aria-current={active ? "page" : undefined}
        className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
          active ? "bg-primary/10 font-semibold text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/85 px-4 backdrop-blur-xl md:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-border lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <Link href="/" onClick={(event) => guardedNavigate(event, "/")} className="flex items-center">
            <Image src={logo} alt="Diyo.ai admin" priority className="h-8 w-auto dark:hidden" />
            <Image src={logoDark} alt="Diyo.ai admin" priority className="hidden h-8 w-auto dark:block" />
          </Link>
          <span className="hidden rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary sm:inline">Admin</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={onLogout}
            disabled={signingOut}
            className="h-10 cursor-pointer rounded-xl border border-border bg-card px-4 text-sm font-semibold transition hover:bg-muted disabled:opacity-60"
          >
            {signingOut ? "Logging out…" : "Log out"}
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        <aside
          className={`${open ? "block" : "hidden"} fixed inset-x-0 top-16 bottom-0 z-30 overflow-y-auto border-r border-border bg-background p-4 lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)] lg:w-72 lg:shrink-0`}
        >
          <nav aria-label="Content" className="flex flex-col gap-6">
            {item("/", "Dashboard")}
            {groups.map((group) => (
              <div key={group.title}>
                <div className="mb-1 px-3 text-xs font-bold tracking-widest text-muted-foreground uppercase">{group.title}</div>
                <div className="flex flex-col gap-0.5">
                  {group.items.map((entry) => item(entry.href ?? `/content/${entry.key}`, entry.label))}
                </div>
              </div>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
