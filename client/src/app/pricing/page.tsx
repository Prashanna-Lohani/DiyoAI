import type { Metadata } from "next";

import { getSiteContent } from "@/content";
import { PageHeader, SiteShell } from "@/components/site-shell";

import { getPricing } from "@/content/get";

import { PricingPlans } from "./pricing-plans";

export const metadata: Metadata = { title: "Pricing | Diyo AI" };

export default async function PricingPage() {
  const { hero } = await getSiteContent();
  const pricing = getPricing();
  return (
    <SiteShell>
      <PageHeader
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        highlight={pricing.highlight}
        intro={pricing.intro}
      />
      <section className="px-6 pb-20 md:px-8 lg:px-12">
        <PricingPlans plans={pricing.plans} image={hero.backgroundImage} />
      </section>
    </SiteShell>
  );
}
