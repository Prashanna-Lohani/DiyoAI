import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getSiteContent } from "@/content";
import { getServicePage, getServicePages } from "@/content/get";
import { SiteShell } from "@/components/site-shell";

import { ServiceView } from "./service-view";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServicePages()).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getServicePage((await params).slug);
  if (!page) return {};
  const { page: content } = await getSiteContent();
  const choice = content.services.choices.find((c) => c.id === page.id);
  return choice
    ? { title: `${choice.title} | Diyo AI`, description: choice.description }
    : {};
}

export default async function ServicePage({ params }: Props) {
  const page = await getServicePage((await params).slug);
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
      href: `/services/${c.slug}`,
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
