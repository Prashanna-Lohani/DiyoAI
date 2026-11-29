"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";

import type { ImageSource } from "@/content";
import { cn } from "@/lib/utils";

export type Plan = {
  name: string;
  price: string;
  note: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export function PricingPlans({
  plans,
  image,
}: {
  plans: Plan[];
  image: ImageSource;
}) {
  return (
    <div className="mx-auto grid max-w-312 grid-cols-1 gap-8 md:grid-cols-3">
      {plans.map((plan, i) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
          whileHover={{ y: -10 }}
          className={cn(
            "group relative flex min-h-[560px] flex-col overflow-hidden rounded-2xl border bg-linear-to-b from-primary/8 via-card to-card p-8 transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/20",
            plan.featured
              ? "border-primary shadow-xl shadow-primary/15"
              : "border-border",
          )}
        >
          <Image
            src={image}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full object-cover object-bottom opacity-60 dark:opacity-[0.12] transition-transform duration-700 select-none group-hover:scale-105"
          />

          <div className="relative z-10 flex flex-1 flex-col">
            {plan.featured && (
              <span className="mb-3 w-fit rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                Most popular
              </span>
            )}
            <h2 className="text-lg font-bold text-foreground">{plan.name}</h2>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-foreground">
                {plan.price}
              </span>
              <span className="text-sm text-muted-foreground">{plan.note}</span>
            </div>
            <ul className="mt-6 mb-8 space-y-3">
              {plan.features.map((feature, j) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 + 0.3 + j * 0.08 }}
                  className="flex gap-3 text-sm text-foreground/85"
                >
                  <FiCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                  {feature}
                </motion.li>
              ))}
            </ul>
            <Link
              href="/contact"
              className={cn(
                "mt-auto inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-bold transition-colors",
                plan.featured
                  ? "bg-primary text-primary-foreground hover:bg-primary/85"
                  : "border border-border bg-card text-foreground hover:bg-muted",
              )}
            >
              {plan.cta}
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
