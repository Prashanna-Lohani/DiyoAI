import type { CSSProperties, ReactNode } from "react";

import { getSiteContent } from "@/content";
import { DashboardFiveFooter } from "@/app/(Home)/landing/components/footer";
import { DashboardFiveNavbar } from "@/app/(Home)/landing/components/navbar";

/** Navbar + footer wrapper shared by every inner page. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const { settings } = await getSiteContent();
  return (
    <div
      className="flex flex-1 flex-col"
      style={
        {
          "--primary": settings.primaryColor,
          "--primary-foreground": "#ffffff",
        } as CSSProperties
      }
    >
      <DashboardFiveNavbar
        logo={settings.logo}
        logoDark={settings.logoDark}
        nav={settings.nav}
        cta={settings.navCta}
      />
      <main className="flex flex-1 flex-col">{children}</main>
      <DashboardFiveFooter settings={settings} />
    </div>
  );
}

export { PageHeader } from "./page-header";
