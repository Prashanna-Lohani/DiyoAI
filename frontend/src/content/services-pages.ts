export type ServicePage = {
  /** URL segment: /services/<slug> */
  slug: string;
  /** Matches an id in content.page.services.choices (title, description, example). */
  id: string;
  steps: { title: string; text: string }[];
  useCases: string[];
};

// Detail-page extras for each service. Placeholder copy; edit freely.
export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "translation",
    id: "translation",
    steps: [
      { title: "Send your text", text: "Paste text on the platform or send it through the API." },
      { title: "We translate", text: "Models tuned for Nepali keep meaning, tone and names intact." },
      { title: "Review & use", text: "Get the result instantly, ready to publish or edit." },
    ],
    useCases: ["Websites and apps", "Government and NGO documents", "Customer support replies", "Learning material"],
  },
  {
    slug: "text-to-speech",
    id: "speech",
    steps: [
      { title: "Add your text", text: "Provide a script, article or any short message." },
      { title: "Pick a voice", text: "Choose a natural Nepali voice that fits your audience." },
      { title: "Download or stream", text: "Get audio files or stream speech straight into your app." },
    ],
    useCases: ["Voice assistants", "Audiobooks and news", "IVR phone menus", "Accessibility for readers"],
  },
  {
    slug: "speech-to-text",
    id: "text",
    steps: [
      { title: "Upload audio", text: "Send recordings, calls or live audio." },
      { title: "We transcribe", text: "Nepali speech is converted to accurate, readable text." },
      { title: "Search & reuse", text: "Use transcripts for notes, captions, analytics or training data." },
    ],
    useCases: ["Meeting and interview notes", "Call-centre analytics", "Media archives", "Voice commands"],
  },
  {
    slug: "subtitling",
    id: "subtitles",
    steps: [
      { title: "Upload your video", text: "Add a video or audio file to the platform." },
      { title: "Timed captions", text: "Speech is transcribed and aligned to the moment it is spoken." },
      { title: "Export", text: "Download SRT or WebVTT files for any video platform." },
    ],
    useCases: ["Films and documentaries", "Online courses", "Social media videos", "News broadcasts"],
  },
];

export const getServicePage = (slug: string) =>
  SERVICE_PAGES.find((page) => page.slug === slug);
