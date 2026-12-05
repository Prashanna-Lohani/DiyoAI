import type { ReactNode } from "react";

import { AppShell, type NavGroup } from "@/components/app-shell";
import { DialogProvider } from "@/components/dialogs";
import { enabled as devTools } from "@/lib/api-log";
import { DOCS, GROUPS } from "@/lib/docs";

export default function AppLayout({ children }: { children: ReactNode }) {
  const groups: NavGroup[] = GROUPS.map((title) => ({
    title,
    items: DOCS.filter((doc) => doc.group === title).map((doc) => ({ key: doc.key, label: doc.label, href: doc.href })),
  }));
  // Development only: see every call the admin makes to the backend.
  if (devTools) groups.push({ title: "Developer", items: [{ key: "api-log", label: "API activity", href: "/api-log" }] });
  return (
    <DialogProvider>
      <AppShell groups={groups}>{children}</AppShell>
    </DialogProvider>
  );
}
