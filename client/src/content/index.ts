import { DEFAULT_CONTENT } from "./defaults";
import {
  DEFAULT_PRESERVATION_PAGE,
  type PreservationPage,
} from "./preservation-page";
import { fillNavDescriptions } from "./nav";
import { SECTION_IDS, type SiteContent } from "./types";

export { DEFAULT_CONTENT } from "./defaults";
export type * from "./types";
export type { PreservationPage } from "./preservation-page";

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Derives the fields editors should never have to type by hand. Idempotent. */
function normalize(content: SiteContent): SiteContent {
  const { page, settings } = content;

  settings.nav = fillNavDescriptions(settings.nav, DEFAULT_CONTENT.settings.nav);


  page.services.choices = page.services.choices.map((choice, i) => {
    const ex = choice.example as typeof choice.example & {
      sourceIsWaveform?: boolean;
      outputIsWaveform?: boolean;
    };
    return {
      ...choice,
      id: choice.id ?? `service-${i}`,
      no: pad(i),
      example: {
        ...ex,
        source: ex.sourceIsWaveform ? "wave" : (ex.source ?? ""),
        output: ex.outputIsWaveform ? "wave" : (ex.output ?? ""),
      },
    };
  });
  page.preservation.stages = page.preservation.stages.map((stage, i) => ({
    ...stage,
    no: pad(i),
  }));

  // Sections added later to the code (but missing from the saved layout)
  // still show up at the end rather than vanishing.
  const known = new Set(page.layout.map((l) => l.section));
  for (const section of SECTION_IDS) {
    if (!known.has(section)) page.layout.push({ section, visible: true });
  }
  return content;
}


import { getDoc, readOverride } from "./cms";
import { merge } from "./merge";

// Defaults live in the code; anything saved in the admin app (stored in the
// backend database) is laid on top of them.
export async function getSiteContent(): Promise<SiteContent> {
  const d = structuredClone(DEFAULT_CONTENT);
  const page = { ...d.page } as Record<string, unknown>;
  for (const id of SECTION_IDS) {
    page[id] = merge(d.page[id], await readOverride(`home-${id}`));
  }
  const layout = ((await readOverride("home-layout")) as { layout?: SiteContent["page"]["layout"] } | undefined)?.layout;
  if (layout && layout.length > 0) page.layout = layout;

  return normalize({
    settings: merge(d.settings, await readOverride("settings")),
    hero: merge(d.hero, await readOverride("hero")),
    page: page as SiteContent["page"],
  });
}

export async function getPreservationPage(): Promise<PreservationPage> {
  return getDoc("preservation-page", DEFAULT_PRESERVATION_PAGE);
}
