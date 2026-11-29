export type ChangeType =
  | "added"
  | "changed"
  | "fixed"
  | "deprecated"
  | "removed"
  | "breaking";

export type Change = { type: ChangeType; area: string; text: string };

export type Release = {
  version: string;
  date: string;
  summary: string;
  migration?: string[];
  changes: Change[];
};

export const CHANGE_LABELS: Record<ChangeType, string> = {
  added: "Added",
  changed: "Changed",
  fixed: "Fixed",
  deprecated: "Deprecated",
  removed: "Removed",
  breaking: "Breaking",
};

export const CHANGE_ORDER: ChangeType[] = [
  "breaking",
  "added",
  "changed",
  "deprecated",
  "removed",
  "fixed",
];

// Dummy release notes for layout purposes; newest first. Replace with real
// release history (or a CMS) when available.
export const RELEASES: Release[] = [
  {
    version: "2.1.0",
    date: "2026-03-20",
    summary: "Streaming speech-to-text and new Nepali voices.",
    changes: [
      { type: "added", area: "Speech-to-Text", text: "Real-time streaming transcription over WebSocket." },
      { type: "added", area: "Text-to-Speech", text: "Two new Nepali voices: one female, one male." },
      { type: "added", area: "SDK", text: "Official JavaScript SDK with TypeScript types." },
      { type: "changed", area: "Translation", text: "Improved quality for Nepali ↔ English technical text." },
      { type: "fixed", area: "Subtitling", text: "SRT exports no longer drift on files longer than one hour." },
    ],
  },
  {
    version: "2.0.0",
    date: "2025-12-04",
    summary: "A unified API with consistent errors and API keys per project.",
    migration: [
      "Replace the old `/v1/` base path with `/v2/`.",
      "Send your key in the `Authorization: Bearer` header instead of the `api_key` query parameter.",
      "Read error details from `error.code` and `error.message` in the response body.",
    ],
    changes: [
      { type: "breaking", area: "API", text: "Base path moved from /v1 to /v2." },
      { type: "breaking", area: "Auth", text: "API keys must be sent as a Bearer token." },
      { type: "added", area: "Agent Studio", text: "Create and manage AI agents through the API." },
      { type: "added", area: "Dashboard", text: "Separate API keys and usage reports for each project." },
      { type: "changed", area: "Errors", text: "All endpoints now return a consistent error object." },
      { type: "deprecated", area: "Auth", text: "Query-string API keys will stop working in 3.0." },
    ],
  },
  {
    version: "1.5.0",
    date: "2025-08-18",
    summary: "Subtitling improvements and faster translation.",
    changes: [
      { type: "added", area: "Subtitling", text: "WebVTT export alongside SRT." },
      { type: "added", area: "Translation", text: "Batch endpoint for translating up to 100 strings at once." },
      { type: "changed", area: "Translation", text: "Median response time reduced by about 40%." },
      { type: "fixed", area: "Text-to-Speech", text: "Numbers and dates are now read correctly in Nepali." },
    ],
  },
  {
    version: "1.0.0",
    date: "2025-04-02",
    summary: "First public release of the Diyo AI API.",
    changes: [
      { type: "added", area: "Translation", text: "Translate text between Nepali and English." },
      { type: "added", area: "Text-to-Speech", text: "Generate natural Nepali speech from text." },
      { type: "added", area: "Speech-to-Text", text: "Transcribe Nepali audio files." },
      { type: "added", area: "Subtitling", text: "Generate timed subtitles from audio or video." },
    ],
  },
];

export const LATEST = RELEASES[0];

export const getRelease = (version: string) =>
  RELEASES.find((release) => release.version === version);

export const formatReleaseDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
