import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getSiteContent } from "@/content";
import { getSolutionPage, getSolutionPages } from "@/content/get";
import { SiteShell } from "@/components/site-shell";

import { SolutionView } from "./solution-view";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSolutionPages()).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getSolutionPage((await params).slug);
  return page
    ? { title: `${page.title} | Diyo AI`, description: page.intro }
    : {};
}

export default async function SolutionPage({ params }: Props) {
  const page = await getSolutionPage((await params).slug);
  if (!page) notFound();

  const { page: content } = await getSiteContent();
  const others = (await getSolutionPages()).filter((p) => p.slug !== page.slug).map((p) => ({
    title: p.title,
    intro: p.intro,
    href: `/solutions/${p.slug}`,
  }));

  return (
    <SiteShell>
      <SolutionView page={page} solutions={content.solutions} others={others} />
    </SiteShell>
  );
}
