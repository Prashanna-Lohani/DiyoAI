import type { Metadata } from "next";

import { getPreservationPage, getSiteContent } from "@/content";
import { SiteShell } from "@/components/site-shell";

import { PreservationView } from "./preservation-view";

export const metadata: Metadata = { title: "Language Preservation | Diyo AI" };

export default async function LanguagePreservationPage() {
  const [content, { hero }] = await Promise.all([
    getPreservationPage(),
    getSiteContent(),
  ]);
  return (
    <SiteShell>
      <PreservationView content={content} image={hero.backgroundImage} />
    </SiteShell>
  );
}
