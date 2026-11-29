import type { ReactNode } from "react";

import { AppShell, type NavGroup } from "@/components/app-shell";
import { DialogProvider } from "@/components/dialogs";
import { DOCS, GROUPS } from "@/lib/docs";

export default function AppLayout({ children }: { children: ReactNode }) {
  const groups: NavGroup[] = GROUPS.map((title) => ({
    title,
    items: DOCS.filter((doc) => doc.group === title).map((doc) => ({ key: doc.key, label: doc.label, href: doc.href })),
  }));
  return (
    <DialogProvider>
      <AppShell groups={groups}>{children}</AppShell>
    </DialogProvider>
  );
}
