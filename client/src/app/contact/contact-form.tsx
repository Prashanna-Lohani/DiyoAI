"use client";

import { useState, type FormEvent } from "react";

import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Name is required";
    if (!data.email?.trim()) next.email = "Email is required";
    else if (!EMAIL.test(data.email.trim())) next.email = "Enter a valid email";
    if (!data.message?.trim()) next.message = "Message is required";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full min-h-72 flex-col items-center justify-center text-center"
      >
        <FiCheckCircle className="size-14 text-primary" />
        <h2 className="mt-4 text-2xl font-bold text-foreground">Thank you!</h2>
        <p className="mt-2 text-muted-foreground">
          We have received your message and will reply soon.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <Field label="Name" required error={errors.name}>
        <Input name="name" autoComplete="name" className="h-12 rounded-xl" aria-invalid={!!errors.name} />
      </Field>
      <Field label="Address" error={undefined}>
        <Input name="address" autoComplete="street-address" className="h-12 rounded-xl" />
      </Field>
      <Field label="Email" required error={errors.email}>
        <Input
          name="email"
          type="email"
          autoComplete="email"
          className="h-12 rounded-xl"
          aria-invalid={!!errors.email}
        />
      </Field>
      <Field label="Message" required error={errors.message}>
        <textarea
          name="message"
          rows={5}
          aria-invalid={!!errors.message}
          className="w-full rounded-xl border border-input bg-transparent px-2.5 py-2 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm"
        />
      </Field>
      {/* Spam trap: hidden from people, bots fill it in and are ignored. */}
      <div aria-hidden="true" className="absolute -left-2499.75 h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-destructive">
          Something went wrong. Please try again.
        </p>
      )}
      <Button
        type="submit"
        disabled={status === "sending"}
        className="h-12 rounded-xl text-base font-bold shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-foreground">
      <span>
        {label}
        {required && <span className="text-destructive"> *</span>}
      </span>
      {children}
      {error && <span className="text-xs font-normal text-destructive">{error}</span>}
    </label>
  );
}
