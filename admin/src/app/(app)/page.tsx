import Link from "next/link";

import { DOCS, GROUPS } from "@/lib/docs";

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-extrabold tracking-tight">Content</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Choose a section to edit. Changes are saved into the website project and appear on the site after a refresh
        (or the next deploy).
      </p>
      {GROUPS.map((group) => (
        <section key={group} className="mt-10">
          <h2 className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{group}</h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {DOCS.filter((doc) => doc.group === group).map((doc) => (
              <Link
                key={doc.key}
                href={doc.href ?? `/content/${doc.key}`}
                className="rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
              >
                <strong className="block">{doc.label}</strong>
                <span className="mt-1 block text-sm text-muted-foreground">{doc.description}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
