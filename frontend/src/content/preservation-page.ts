import type { NavItem } from "./types";

export type PreservationPage = {
  hero: {
    eyebrow: string;
    heading: string;
    headingHighlight: string;
    intro: string;
    primaryCta: NavItem;
    secondaryCta: NavItem;
  };
  stats: { value: string; label: string }[];
  process: {
    eyebrow: string;
    heading: string;
    text: string;
    steps: { kicker: string; title: string; description: string; points: string[] }[];
  };
  languages: {
    eyebrow: string;
    heading: string;
    text: string;
    items: { name: string; native: string; status: string }[];
  };
  initiatives: {
    eyebrow: string;
    heading: string;
    text: string;
    items: { name: string; description: string; tags: string[]; link: NavItem }[];
  };
  cta: { heading: string; text: string; button: NavItem };
};

// Stats and the language list are placeholders for layout; replace them with
// real figures in the Studio ("Language Preservation page").
export const DEFAULT_PRESERVATION_PAGE: PreservationPage = {
  hero: {
    eyebrow: "Language Preservation",
    heading: "Keeping every voice",
    headingHighlight: "alive",
    intro:
      "We document, structure and develop language resources for the languages of Nepal and the Himalayas, so they can live on in the digital world.",
    primaryCta: { label: "Partner with us", href: "/contact", internalLink: true },
    secondaryCta: { label: "See how it works", href: "#process", internalLink: true },
  },
  stats: [
    { value: "10+", label: "Languages in focus" },
    { value: "1,000+", label: "Hours of speech" },
    { value: "50+", label: "Community contributors" },
    { value: "2", label: "Language initiatives" },
  ],
  process: {
    eyebrow: "How it works",
    heading: "From a spoken word to a living resource",
    text: "Documenting a language is only the beginning. Our process turns recordings into structured, reusable resources.",
    steps: [
      {
        kicker: "Listen & document",
        title: "Language Data Collection",
        description:
          "We record speech, voices and text with speakers, with consent and fair compensation.",
        points: ["Community recordings", "Consent & ethics first", "Quality-checked audio"],
      },
      {
        kicker: "Understand & structure",
        title: "Language Annotation",
        description:
          "Collected material is transcribed, labelled and organised into structured datasets.",
        points: ["Transcription", "Linguistic labelling", "Reviewed by native speakers"],
      },
      {
        kicker: "Preserve & enable",
        title: "Language Revitalization",
        description:
          "Resources are developed for digital use, from keyboards to voice assistants.",
        points: ["Open resources", "Speech & language tools", "Teaching material"],
      },
    ],
  },
  languages: {
    eyebrow: "Languages",
    heading: "Languages we work with",
    text: "A growing list of languages, at different stages of documentation.",
    items: [
      { name: "Nepali", native: "नेपाली", status: "Digital tools" },
      { name: "Newar", native: "नेपाल भाषा", status: "Annotating" },
      { name: "Maithili", native: "मैथिली", status: "Annotating" },
      { name: "Tamang", native: "तामाङ", status: "Collecting" },
      { name: "Sherpa", native: "शेर्पा", status: "Collecting" },
      { name: "Yeti Voices", native: "येती भाषा", status: "Documenting" },
    ],
  },
  initiatives: {
    eyebrow: "Initiatives",
    heading: "Rooted in language, built for its future",
    text: "Our in-house initiatives focus on regional and Himalayan languages.",
    items: [
      {
        name: "NepSwor",
        description:
          "Speech and language resources for Nepali and the languages of Nepal.",
        tags: ["Speech data", "Open resources"],
        link: { label: "Learn more", href: "/contact", internalLink: true },
      },
      {
        name: "YetiVoices",
        description:
          "Documenting Himalayan languages with the communities that speak them.",
        tags: ["Himalayan languages", "Community-led"],
        link: { label: "Learn more", href: "/contact", internalLink: true },
      },
    ],
  },
  cta: {
    heading: "Help us preserve a language",
    text: "Whether you speak an endangered language, run a community project or fund research, we would love to work together.",
    button: { label: "Get in touch", href: "/contact", internalLink: true },
  },
};
