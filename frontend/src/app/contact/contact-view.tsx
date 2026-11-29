"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

import type { ImageSource, SiteSettings } from "@/content";

import { ContactForm } from "./contact-form";

const RISE = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function ContactView({
  contact,
  image,
}: {
  contact: SiteSettings["contact"];
  image: ImageSource;
}) {
  const items = [
    { icon: FiMail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    {
      icon: FiPhone,
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, "")}`,
    },
    { icon: FiMapPin, label: "Address", value: contact.address, href: undefined },
  ].filter((item) => item.value);

  return (
    <section className="relative flex-1 overflow-hidden bg-linear-to-b from-primary/10 via-background to-background px-6 py-16 md:px-8 lg:px-12 lg:py-24">
      {/* Floating background blobs */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-primary/15 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-0 size-96 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-312">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="max-w-2xl"
        >
          <motion.span
            variants={RISE}
            className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary"
          >
            Contact
          </motion.span>
          <motion.h1
            variants={RISE}
            className="mt-4 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl"
          >
            Let&apos;s build something <span className="text-primary">together</span>
          </motion.h1>
          <motion.p variants={RISE} className="mt-4 text-lg text-muted-foreground">
            Tell us about your project and we will get back to you soon.
          </motion.p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.2fr]">
          <motion.aside
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative flex min-h-[420px] flex-col overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-xl shadow-primary/25"
          >
            <Image
              src={image}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full object-cover object-bottom opacity-25 mix-blend-luminosity select-none"
            />
            <div className="relative z-10">
              <h2 className="text-2xl font-bold">Get in touch</h2>
              <p className="mt-2 max-w-xs text-sm text-primary-foreground/80">
                Questions about our services, solutions or pricing? We would love to hear from you.
              </p>
              <ul className="mt-8 space-y-5">
                {items.map(({ icon: Icon, label, value, href }, i) => {
                  const body = (
                    <>
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15 transition-colors group-hover:bg-white group-hover:text-primary">
                        <Icon className="size-5" />
                      </span>
                      <span>
                        <span className="block text-xs tracking-widest text-primary-foreground/70 uppercase">
                          {label}
                        </span>
                        <span className="block text-sm font-medium">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <motion.li
                      key={label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                    >
                      {href ? (
                        <a href={href} className="group flex items-center gap-4">
                          {body}
                        </a>
                      ) : (
                        <div className="group flex items-center gap-4">{body}</div>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
            className="rounded-3xl border border-border bg-card/90 p-8 shadow-xl shadow-primary/10 backdrop-blur-sm md:p-10"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
