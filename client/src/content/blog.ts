export type BlogStatus = "draft" | "published" | "archived";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  /** Only published posts appear on the website. Missing means published. */
  status?: BlogStatus;
  /** Cover image path under /public; a gradient is shown when omitted. */
  image?: string;
  /** Plain paragraphs (older posts). */
  body?: string[];
  /** How many times the post was opened. Missing when the backend is not available. */
  views?: number;
  /** True for the single most-viewed post; if posts tie, the most recent one. */
  hot?: boolean;
  /** Rich text (HTML) written in the admin editor; takes priority over body. */
  content?: string;
};

// Dummy posts for layout purposes; replace with real content / a CMS later.
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "building-speech-ai-for-nepali",
    title: "Building speech AI for Nepali: what we learned",
    excerpt:
      "Low-resource languages need more than a translated model. Here is how we approached data, dialects and evaluation.",
    category: "Speech AI",
    author: "Diyo AI Team",
    date: "2026-03-12",
    image: "/blog/dining-table.jpg",
    body: [
      "Nepali is spoken by millions, yet high-quality speech datasets are scarce. Building a reliable speech-to-text system starts with the data, not the model.",
      "We collected recordings across regions, ages and recording conditions so the system works on a noisy phone call as well as it does in a studio.",
      "Evaluation matters just as much. We test on real customer audio, and track word error rate separately for each dialect so improvements for one group never hide regressions for another.",
    ],
  },
  {
    slug: "conversational-ai-for-customer-support",
    title: "Conversational AI for customer support in local languages",
    excerpt:
      "Customers prefer to be helped in their own language. See how voice and chat assistants cut wait times.",
    category: "Solutions",
    author: "Aarav Sharma",
    date: "2026-02-27",
    image: "/blog/budapest-parliament.jpg",
    body: [
      "Support teams spend most of their day answering the same questions. A conversational assistant can handle those instantly, in Nepali or English.",
      "The key is a good handoff. When the assistant is unsure, it passes the full context to a human agent so the customer never repeats themselves.",
      "Start with your top ten questions, measure resolution rate, and expand from there.",
    ],
  },
  {
    slug: "preserving-endangered-languages-with-ai",
    title: "Preserving endangered languages with AI",
    excerpt:
      "Data collection, annotation and revitalization: how technology can help languages of Nepal thrive.",
    category: "Language Preservation",
    author: "Sita Gurung",
    date: "2026-02-10",
    body: [
      "Many languages of Nepal have few written resources. Community-led recording projects are the foundation of any preservation effort.",
      "Once recorded, speech is transcribed and annotated, producing datasets that power both research and everyday tools such as keyboards and voice assistants.",
      "Technology is not a replacement for speakers; it is a way to give their language a place in the digital world.",
    ],
  },
  {
    slug: "subtitling-workflow-best-practices",
    title: "Subtitling workflow best practices",
    excerpt:
      "From transcript to timed captions: a practical checklist for faster, more accurate subtitles.",
    category: "Services",
    author: "Diyo AI Team",
    date: "2026-01-22",
    body: [
      "Good subtitles start with a clean transcript. Automatic transcription gets you most of the way, and a human review pass catches names and technical terms.",
      "Keep lines short, aim for two lines at most, and time them to natural pauses in speech.",
      "Export in the format your platform needs, and keep a glossary so terminology stays consistent across videos.",
    ],
  },
  {
    slug: "getting-started-with-agent-studio",
    title: "Getting started with Agent Studio",
    excerpt:
      "Create your first AI agent in minutes: connect knowledge, pick a voice and go live.",
    category: "Products",
    author: "Rohan Thapa",
    date: "2026-01-08",
    body: [
      "Agent Studio lets you design an AI agent without writing code. Begin by describing what the agent should do and who it talks to.",
      "Next, connect a knowledge base such as your FAQ or help center so answers stay grounded in your own content.",
      "Finally, choose a voice, test the conversation, and publish to your website or phone line.",
    ],
  },
  {
    slug: "text-to-speech-voices-that-sound-human",
    title: "Text-to-speech voices that sound human",
    excerpt:
      "Natural prosody, clear pronunciation and regional accents: what makes a synthetic voice believable.",
    category: "Speech AI",
    author: "Diyo AI Team",
    date: "2025-12-15",
    body: [
      "A believable voice is about rhythm and emphasis as much as clear sounds. Prosody is what separates natural speech from reading aloud.",
      "For Nepali, correct handling of numbers, dates and mixed Nepali-English text is essential for real-world use.",
      "We recommend testing voices on your own scripts before choosing one.",
    ],
  },
  {
    slug: "translation-quality-low-resource-languages",
    title: "Measuring translation quality for low-resource languages",
    excerpt:
      "Automatic metrics only tell part of the story. How we combine human review with benchmarks.",
    category: "Services",
    author: "Diyo AI Team",
    date: "2025-12-02",
    body: [
      "Automatic metrics only tell part of the story. How we combine human review with benchmarks.",
      "This is placeholder content for layout purposes. Replace it with the real article when it is ready.",
    ],
  },
  {
    slug: "ai-calling-assistants-explained",
    title: "AI calling assistants, explained",
    excerpt:
      "What an AI phone agent can handle today, where humans still matter, and how to roll one out.",
    category: "Solutions",
    author: "Aarav Sharma",
    date: "2025-11-20",
    body: [
      "What an AI phone agent can handle today, where humans still matter, and how to roll one out.",
      "This is placeholder content for layout purposes. Replace it with the real article when it is ready.",
    ],
  },
  {
    slug: "website-assistant-setup-guide",
    title: "Setting up a website assistant in an afternoon",
    excerpt:
      "Add a multilingual chat assistant to your site and keep it grounded in your own content.",
    category: "Solutions",
    author: "Rohan Thapa",
    date: "2025-11-05",
    body: [
      "Add a multilingual chat assistant to your site and keep it grounded in your own content.",
      "This is placeholder content for layout purposes. Replace it with the real article when it is ready.",
    ],
  },
  {
    slug: "community-voices-data-collection",
    title: "Community voices: how we collect speech data",
    excerpt:
      "Consent, compensation and quality control in community-driven recording projects.",
    category: "Language Preservation",
    author: "Sita Gurung",
    date: "2025-10-18",
    body: [
      "Consent, compensation and quality control in community-driven recording projects.",
      "This is placeholder content for layout purposes. Replace it with the real article when it is ready.",
    ],
  },
  {
    slug: "api-quickstart-speech-to-text",
    title: "API quickstart: speech-to-text in five minutes",
    excerpt:
      "Authenticate, send audio, and read back a Nepali transcript with a few lines of code.",
    category: "Developers",
    author: "Rohan Thapa",
    date: "2025-10-02",
    body: [
      "Authenticate, send audio, and read back a Nepali transcript with a few lines of code.",
      "This is placeholder content for layout purposes. Replace it with the real article when it is ready.",
    ],
  },
  {
    slug: "why-nepali-needs-its-own-models",
    title: "Why Nepali needs its own models",
    excerpt:
      "General-purpose models struggle with Nepali script, code-mixing and local names.",
    category: "Speech AI",
    author: "Diyo AI Team",
    date: "2025-09-14",
    body: [
      "General-purpose models struggle with Nepali script, code-mixing and local names.",
      "This is placeholder content for layout purposes. Replace it with the real article when it is ready.",
    ],
  },
];

export const getPost = (slug: string) =>
  BLOG_POSTS.find((post) => post.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
