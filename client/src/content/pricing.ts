export type Plan = {
  name: string;
  price: string;
  note: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export type PricingDoc = {
  eyebrow: string;
  title: string;
  highlight: string;
  intro: string;
  plans: Plan[];
};

// Placeholder plans for layout purposes.
export const DEFAULT_PRICING: PricingDoc = {
  eyebrow: "Pricing",
  title: "Simple pricing that grows",
  highlight: "with you",
  intro: "Start free, upgrade when you are ready. Prices shown are placeholders.",
  plans: [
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
  ],
};
