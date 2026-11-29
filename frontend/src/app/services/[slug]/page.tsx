import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getSiteContent } from "@/content";
import { SERVICE_PAGES, getServicePage } from "@/content/services-pages";
import { SiteShell } from "@/components/site-shell";

import { ServiceView } from "./service-view";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getServicePage((await params).slug);
  if (!page) return {};
  const { page: content } = await getSiteContent();
  const choice = content.services.choices.find((c) => c.id === page.id);
  return choice
    ? { title: `${choice.title} | Diyo AI`, description: choice.description }
    : {};
}

export default async function ServicePage({ params }: Props) {
  const page = getServicePage((await params).slug);
  if (!page) notFound();

  const { page: content } = await getSiteContent();
  const { services } = content;
  const choice = services.choices.find((c) => c.id === page.id);
  if (!choice) notFound();

  const others = services.choices
    .filter((c) => c.id !== page.id)
    .map((c) => ({
      title: c.title,
      description: c.description,
      href: `/services/${SERVICE_PAGES.find((p) => p.id === c.id)?.slug ?? ""}`,
    }));

  return (
    <SiteShell>
      <ServiceView
        choice={choice}
        panelLabel={services.panelLabel}
        panelGlyph={services.panelGlyph}
        access={services.access}
        steps={page.steps}
        useCases={page.useCases}
        others={others}
      />
    </SiteShell>
  );
}
