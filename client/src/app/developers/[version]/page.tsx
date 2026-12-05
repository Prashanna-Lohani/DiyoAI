import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

import { getReleases } from "@/content/get";
import { PageHeader, SiteShell } from "@/components/site-shell";

import { DocsLayout } from "../docs-layout";
import { ReleaseNotes } from "../release-notes";

type Props = { params: Promise<{ version: string }> };

export async function generateStaticParams() {
  return (await getReleases()).map((release) => ({ version: release.version }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { version } = await params;
  const release = (await getReleases()).find((r) => r.version === version);
  return release
    ? { title: `v${release.version} release notes | Diyo AI` }
    : {};
}

export default async function ReleasePage({ params }: Props) {
  const { version } = await params;
  const release = (await getReleases()).find((r) => r.version === version);
  if (!release) notFound();

  const RELEASES = await getReleases();
  const LATEST = RELEASES[0];
  const index = RELEASES.findIndex((r) => r.version === release.version);
  const newer = RELEASES[index - 1];
  const older = RELEASES[index + 1];

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Release notes"
        title={`Version ${release.version}`}
        intro={release.summary}
      />
      <DocsLayout current={release.version}>
        <ReleaseNotes
          release={release}
          heading="h2"
          isLatest={release.version === LATEST.version}
        />
        <div className="mt-8 flex items-center justify-between gap-4 text-sm font-semibold">
          {older ? (
            <Link
              href={`/developers/${older.version}`}
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <FiArrowLeft /> v{older.version}
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link
              href={`/developers/${newer.version}`}
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              v{newer.version} <FiArrowRight />
            </Link>
          )}
        </div>
      </DocsLayout>
    </SiteShell>
  );
}
