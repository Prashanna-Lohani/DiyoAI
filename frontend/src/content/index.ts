import { DEFAULT_CONTENT } from "./defaults";
import {
  DEFAULT_PRESERVATION_PAGE,
  type PreservationPage,
} from "./preservation-page";
import { SECTION_IDS, type SiteContent } from "./types";

export { DEFAULT_CONTENT } from "./defaults";
export type * from "./types";
export type { PreservationPage } from "./preservation-page";

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Derives the fields editors should never have to type by hand. Idempotent. */
function normalize(content: SiteContent): SiteContent {
  const { page } = content;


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


// Content is static for now. These stay async so a CMS or API can be plugged in
// here later without touching the pages that call them.
export async function getSiteContent(): Promise<SiteContent> {
  return normalize(structuredClone(DEFAULT_CONTENT));
}

export async function getPreservationPage(): Promise<PreservationPage> {
  return structuredClone(DEFAULT_PRESERVATION_PAGE);
}
