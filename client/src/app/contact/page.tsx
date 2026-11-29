import type { Metadata } from "next";

import { getSiteContent } from "@/content";
import { SiteShell } from "@/components/site-shell";

import { ContactView } from "./contact-view";

export const metadata: Metadata = { title: "Contact | Diyo AI" };

export default async function ContactPage() {
  const { settings, hero } = await getSiteContent();
  return (
    <SiteShell>
      <ContactView contact={settings.contact} image={hero.backgroundImage} />
    </SiteShell>
  );
}
