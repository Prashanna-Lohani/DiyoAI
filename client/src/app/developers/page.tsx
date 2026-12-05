import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import { getReleases } from "@/content/get";
import { PageHeader, SiteShell } from "@/components/site-shell";

import { DocsLayout } from "./docs-layout";
import { ReleaseNotes } from "./release-notes";

export const metadata: Metadata = { title: "Developers & Docs | Diyo AI" };

const AREAS = [
  { title: "Translation", text: "Translate text between Nepali and English, one string or in batches." },
  { title: "Text-to-Speech", text: "Generate natural Nepali speech with a choice of voices." },
  { title: "Speech-to-Text", text: "Transcribe audio files or stream audio in real time." },
  { title: "Subtitling", text: "Create timed subtitles and export SRT or WebVTT." },
  { title: "Agent Studio", text: "Create and manage AI agents programmatically." },
  { title: "SDKs", text: "Official JavaScript SDK with TypeScript types." },
];

// Illustrative only; endpoints are placeholders until the public API is documented.
const sample = (version: string) => `curl https://api.diyo.ai/v${version.split(".")[0]}/translate \\
  -H "Authorization: Bearer $DIYO_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "text": "Hello", "source": "en", "target": "ne" }'`;

export default async function DevelopersPage() {
  const RELEASES = await getReleases();
  const LATEST = RELEASES[0];
  if (!LATEST) return null;
  return (
    <SiteShell>
      <PageHeader
        eyebrow="Developers & Docs"
        title="Build with the"
        highlight="Diyo AI API"
        intro="Guides, release notes and everything that changed between versions."
      />
      <DocsLayout>
        <div className="space-y-12">
          <div>
            <h2 className="text-xl font-bold text-foreground">Quick start</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Example request (illustrative). The current version is v{LATEST.version}.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-2xl bg-[#0f2a4a] p-5 text-sm leading-6 text-sky-100">
              <code>{sample(LATEST.version)}</code>
            </pre>
          </div>

          <div>
            <h2 className="text-xl font-bold text-foreground">What you can build</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {AREAS.map((area) => (
                <div
                  key={area.title}
                  className="rounded-2xl border border-border bg-card/90 p-5 transition-shadow hover:shadow-lg hover:shadow-primary/10"
                >
                  <h3 className="font-bold text-foreground">{area.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{area.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-xl font-bold text-foreground">Latest release</h2>
              <Link
                href={`/developers/${LATEST.version}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                Full notes <FiArrowRight />
              </Link>
            </div>
            <div className="mt-4">
              <ReleaseNotes release={LATEST} isLatest />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Older versions: {RELEASES.slice(1).map((release, i) => (
                <span key={release.version}>
                  {i > 0 && ", "}
                  <Link
                    href={`/developers/${release.version}`}
                    className="font-medium text-primary hover:underline"
                  >
                    v{release.version}
                  </Link>
                </span>
              ))}
            </p>
          </div>
        </div>
      </DocsLayout>
    </SiteShell>
  );
}
