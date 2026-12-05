import { api } from "@/lib/api";

import { ContactManager, type Message, type Recipient } from "./contact-manager";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [recipients, messages] = await Promise.all([
    api<Recipient[]>("/contact/recipients/"),
    api<Message[]>("/contact/messages/"),
  ]);
  return <ContactManager recipients={recipients} messages={messages} />;
}
