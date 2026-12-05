"use client";

import { useState, useTransition, type FormEvent } from "react";

import { useConfirm } from "@/components/dialogs";

import { addRecipient, deleteMessage, removeRecipient, sendTestEmail, setRecipientActive } from "./actions";

export type Recipient = { id: number; email: string; name: string; is_active: boolean };
export type Message = {
  id: number;
  name: string;
  email: string;
  address: string;
  message: string;
  created_at: string;
  emailed_to: string[];
  email_error: string;
};

const input =
  "h-11 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";
const primary =
  "inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60";
const outline =
  "inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border px-5 text-sm font-semibold transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60";

export function ContactManager({ recipients, messages }: { recipients: Recipient[]; messages: Message[] }) {
  const confirm = useConfirm();
  const [pending, start] = useTransition();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [test, setTest] = useState<{ ok: boolean; text: string } | null>(null);

  const activeCount = recipients.filter((r) => r.is_active).length;

  const add = (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    start(async () => {
      const result = await addRecipient(email, name);
      if (result.ok) {
        setEmail("");
        setName("");
      } else setError(result.error);
    });
  };

  const toggle = (recipient: Recipient) =>
    start(async () => {
      const result = await setRecipientActive(recipient.id, !recipient.is_active);
      if (!result.ok) setError(result.error);
    });

  const remove = async (recipient: Recipient) => {
    const ok = await confirm({
      title: "Remove this address?",
      message: `${recipient.email} will no longer receive messages from the Contact us page.`,
      confirmLabel: "Remove",
      tone: "danger",
    });
    if (!ok) return;
    start(async () => {
      const result = await removeRecipient(recipient.id);
      if (!result.ok) setError(result.error);
    });
  };

  const removeMessage = async (message: Message) => {
    const ok = await confirm({
      title: "Delete this message?",
      message: `The message from ${message.name} will be deleted for good.`,
      confirmLabel: "Delete",
      tone: "danger",
    });
    if (ok) start(async () => void (await deleteMessage(message.id)));
  };

  const sendTest = () => {
    setTest(null);
    start(async () => {
      const result = await sendTestEmail();
      setTest(
        result.ok
          ? { ok: true, text: `Test email sent to ${result.to.join(", ")}. Check the inbox (and spam).` }
          : { ok: false, text: result.error },
      );
    });
  };

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-extrabold tracking-tight">Contact us</h1>
      <p className="mt-1 max-w-2xl text-muted-foreground">
        Every message sent from the website&apos;s Contact us page is emailed to all addresses switched on below. Add as many as you
        like.
      </p>

      <section className="mt-8 rounded-2xl border border-border bg-card p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Who receives the emails</h2>
          <span className="text-sm text-muted-foreground">
            {activeCount === 0 ? "None switched on" : `${activeCount} switched on`}
          </span>
        </div>

        {activeCount === 0 && (
          <p className="mt-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-200">
            No address is switched on, so messages go to the backup address set on the server. Add an address below.
          </p>
        )}

        <ul className="mt-4 divide-y divide-border rounded-xl border border-border">
          {recipients.length === 0 && <li className="p-4 text-sm text-muted-foreground">No addresses yet.</li>}
          {recipients.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-3 p-3 pl-4">
              <div className={`min-w-0 flex-1 ${r.is_active ? "" : "opacity-55"}`}>
                <div className="truncate font-semibold">{r.email}</div>
                {r.name && <div className="truncate text-sm text-muted-foreground">{r.name}</div>}
              </div>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={r.is_active}
                  disabled={pending}
                  onChange={() => toggle(r)}
                  className="size-4 accent-[var(--primary)]"
                />
                {r.is_active ? "On" : "Paused"}
              </label>
              <button type="button" onClick={() => remove(r)} disabled={pending} className={`${outline} h-9 px-4 text-red-600 dark:text-red-400`}>
                Remove
              </button>
            </li>
          ))}
        </ul>

        <form onSubmit={add} className="mt-4 grid gap-3 sm:grid-cols-[1fr_12rem_auto]">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            aria-label="Email address"
            className={input}
          />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name (optional)"
            aria-label="Name"
            maxLength={100}
            className={input}
          />
          <button type="submit" disabled={pending} className={primary}>
            Add address
          </button>
        </form>
        {error && <p className="mt-3 text-sm font-medium text-red-600 dark:text-red-400">{error}</p>}

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-5">
          <button type="button" onClick={sendTest} disabled={pending} className={outline}>
            Send a test email
          </button>
          <span className="text-sm text-muted-foreground">Checks that the server can send email to the addresses above.</span>
        </div>
        {test && (
          <p className={`mt-3 text-sm font-medium break-words ${test.ok ? "text-emerald-700 dark:text-emerald-300" : "text-red-600 dark:text-red-400"}`}>
            {test.text}
          </p>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-bold">Messages received</h2>
        <p className="mt-1 text-sm text-muted-foreground">Every message is saved here, even if the email could not be sent.</p>

        {messages.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">No messages yet.</p>
        ) : (
          <ul className="mt-4 flex flex-col gap-3">
            {messages.map((m) => (
              <li key={m.id} className="rounded-2xl border border-border bg-card">
                <details>
                  <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4 text-sm">
                    <strong className="text-base">{m.name}</strong>
                    <span className="text-muted-foreground">{m.email}</span>
                    <span className="ml-auto flex items-center gap-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          m.email_error
                            ? "bg-red-500/10 text-red-600 dark:text-red-400"
                            : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        }`}
                      >
                        {m.email_error ? "Email failed" : `Emailed to ${m.emailed_to.length}`}
                      </span>
                      <span className="text-muted-foreground">{new Date(m.created_at).toLocaleString()}</span>
                    </span>
                  </summary>
                  <div className="border-t border-border p-5 text-sm">
                    {m.address && (
                      <p className="mb-3 text-muted-foreground">
                        <b className="text-foreground">Address:</b> {m.address}
                      </p>
                    )}
                    <p className="rounded-xl bg-muted p-4 leading-7 break-words whitespace-pre-wrap">{m.message}</p>
                    {m.email_error && <p className="mt-3 break-words text-red-600 dark:text-red-400">{m.email_error}</p>}
                    {!m.email_error && m.emailed_to.length > 0 && (
                      <p className="mt-3 text-muted-foreground">Sent to: {m.emailed_to.join(", ")}</p>
                    )}
                    <div className="mt-4 flex gap-3">
                      <a href={`mailto:${m.email}`} className={`${outline} h-9 px-4`}>
                        Reply by email
                      </a>
                      <button type="button" onClick={() => removeMessage(m)} disabled={pending} className={`${outline} h-9 px-4 text-red-600 dark:text-red-400`}>
                        Delete
                      </button>
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
