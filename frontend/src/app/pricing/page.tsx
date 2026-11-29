import type { Metadata } from "next";

import { getSiteContent } from "@/content";
import { PageHeader, SiteShell } from "@/components/site-shell";

import { PricingPlans, type Plan } from "./pricing-plans";

export const metadata: Metadata = { title: "Pricing | Diyo AI" };

// Dummy plans for layout purposes.
const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "Free",
    note: "For trying things out",
    features: [
      "1,000 translation characters / month",
      "10 minutes of speech-to-text",
      "Community support",
    ],
    cta: "Get started",
  },
  {
    name: "Business",
    price: "$99",
    note: "per month",
    features: [
      "Unlimited translation",
      "20 hours of speech-to-text & text-to-speech",
      "1 AI agent on Agent Studio",
      "Email support",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "tailored to your volume",
    features: [
      "Unlimited usage and agents",
      "AI calling assistants",
      "Dedicated onboarding and SLA",
      "Custom language models",
    ],
    cta: "Contact sales",
  },
];

export default async function PricingPage() {
  const { hero } = await getSiteContent();
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Pricing"
        title="Simple pricing that grows"
        highlight="with you"
        intro="Start free, upgrade when you are ready. Prices shown are placeholders."
      />
      <section className="px-6 pb-20 md:px-8 lg:px-12">
        <PricingPlans plans={PLANS} image={hero.backgroundImage} />
      </section>
    </SiteShell>
  );
}
