import Image from "next/image";

import logo from "@/assets/logo.png";
import logoDark from "@/assets/logo-dark.png";

import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-b from-primary/10 via-background to-background px-6 py-12">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-primary/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 size-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative w-full max-w-md rounded-3xl border border-border bg-card/90 p-8 shadow-xl shadow-primary/10 backdrop-blur-sm sm:p-10">
        <Image src={logo} alt="Diyo.ai" priority className="h-9 w-auto dark:hidden" />
        <Image src={logoDark} alt="Diyo.ai" priority className="hidden h-9 w-auto dark:block" />
        <h1 className="mt-8 text-2xl font-extrabold tracking-tight">Admin sign in</h1>
        <p className="mt-1 mb-8 text-sm text-muted-foreground">Enter your credentials to continue.</p>
        <LoginForm />
      </div>
    </main>
  );
}
