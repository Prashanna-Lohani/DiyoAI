import type { NavItem } from "./types";

/**
 * Everything a solution page renders comes from this shape. No copy is
 * hard-coded in the view, and every section is optional (it is skipped when
 * missing or empty), so a CMS can own any of it.
 */
export type SolutionPage = {
  /** URL segment: /solutions/<slug> */
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  /** Short note shown under the intro, e.g. "Solution direction". */
  badge?: string;
  primaryCta?: NavItem;
  secondaryCta?: NavItem;
  /** Which illustration the page shows under the hero. */
  demo: "conversational" | "agents" | "calling";
  overview?: { heading: string; text: string; points: string[] };
  features?: { heading: string; text?: string; items: { title: string; text: string }[] };
  steps?: { heading: string; text?: string; items: { title: string; text: string }[] };
  useCases?: { heading: string; text?: string; items: { title: string; text: string }[] };
  conversation?: {
    heading: string;
    text?: string;
    context?: string;
    messages: { from: "user" | "bot"; text: string }[];
    note?: string;
  };
  inAction?: {
    heading: string;
    text?: string;
    items: { name: string; description: string; link: NavItem }[];
  };
  trustedBy?: { heading: string; names: string[] };
  faq?: { question: string; answer: string }[];
  cta?: { heading: string; text: string; button: NavItem };
};

// Written from the content on diyo.ai and agentstudio.diyo.ai. Items marked
// "illustrative" are examples, not recorded conversations.
export const SOLUTION_PAGES: SolutionPage[] = [
  {
    slug: "conversational-ai",
    title: "Conversational AI",
    eyebrow: "Text & voice",
    intro:
      "Help people ask questions and access information in the languages they use. Chatbots and voice bots are two ways into the same conversation.",
    primaryCta: { label: "Talk to Diyo", href: "/contact", internalLink: true },
    secondaryCta: { label: "See it in action", href: "#in-action", internalLink: true },
    demo: "conversational",
    overview: {
      heading: "Conversations in the language people speak",
      text: "Conversational AI from Diyo is built for Nepali and the languages of Nepal, so people can ask in their own words, by typing or by speaking.",
      points: [
        "Understands Nepali, English and Romanized Nepali",
        "Answers from your own knowledge base",
        "One experience across text and voice",
      ],
    },
    features: {
      heading: "Two ways into the same conversation",
      items: [
        {
          title: "Chatbots",
          text: "Text conversations for customer support, citizen information and everyday digital services. People type in Nepali, English and more.",
        },
        {
          title: "Voice bots",
          text: "Speech-based interaction brings local-language conversations to voice-enabled experiences, with replies spoken back in natural Nepali.",
        },
        {
          title: "Grounded in knowledge",
          text: "Understanding is combined with your knowledge base, so answers come from information you trust.",
        },
      ],
    },
    steps: {
      heading: "How a voice conversation works",
      text: "From a spoken question to a spoken answer in a few steps.",
      items: [
        { title: "Speech", text: "The person speaks, for example: “नमस्ते, मलाई सहयोग चाहियो”." },
        { title: "Transcription", text: "Nepali speech is converted to text." },
        { title: "AI understanding", text: "Intent is recognised and matched with the knowledge base." },
        { title: "Response", text: "A reply is written: “अवश्य, म सहयोग गर्छु…”." },
        { title: "Natural voice", text: "The reply is spoken back in natural Nepali." },
      ],
    },
    useCases: {
      heading: "Where it helps",
      items: [
        { title: "Customer support", text: "Answer common questions instantly, day and night." },
        { title: "Citizen information", text: "Help people find public service information and raise grievances." },
        { title: "Health information", text: "Give clear, confidential answers on sensitive topics." },
        { title: "Everyday digital services", text: "Guide people through forms, bookings and enquiries." },
      ],
    },
    conversation: {
      heading: "A conversation in Nepali",
      context: "Chatbot",
      messages: [
        { from: "user", text: "नमस्ते, मलाई सहयोग चाहियो" },
        { from: "bot", text: "अवश्य, म सहयोग गर्छु। तपाईंलाई के जानकारी चाहिएको हो?" },
      ],
      note: "Typing in Nepali, English and more.",
    },
    inAction: {
      heading: "Solutions in action",
      text: "Real human needs, local AI responses. From everyday conversations to public services and health information, language makes technology more approachable.",
      items: [
        {
          name: "Golu",
          description:
            "From crisis support and reliable information during the pandemic to daily news, fun and assistance, all in Nepali.",
          link: { label: "Explore Golu", href: "https://www.diyo.ai/golu", externalLink: true },
        },
        {
          name: "Muna",
          description: "AI for accessible public service.",
          link: { label: "Explore Muna", href: "https://www.diyo.ai/muna", externalLink: true },
        },
        {
          name: "Juna",
          description:
            "AI for accessible health information: a friendly, confidential chatbot that speaks Nepali, English and Romanized Nepali.",
          link: { label: "Explore Juna", href: "https://safeabortion.diyo.ai", externalLink: true },
        },
      ],
    },
    trustedBy: {
      heading: "Trusted by organisations across Nepal",
      names: [
        "TATA",
        "Yeti Airlines",
        "United Nations Development Programme",
        "Butwal Sub-Metropolitan City",
        "Lalitpur Metropolitan City",
        "Nepal Tourism Board",
      ],
    },
    faq: [
      {
        question: "Which languages does it support?",
        answer:
          "Conversational AI from Diyo is built for Nepali and the languages of Nepal, and also works in English and Romanized Nepali.",
      },
      {
        question: "What is the difference between a chatbot and a voice bot?",
        answer:
          "A chatbot holds a text conversation. A voice bot lets people speak and replies in natural speech. Both can use the same knowledge.",
      },
      {
        question: "Can it hand over to a person?",
        answer:
          "Yes. When a question needs a human, the conversation can be passed to your team.",
      },
    ],
    cta: {
      heading: "Start a conversation in your language",
      text: "Tell us what your users ask most and we will show you how Conversational AI can answer.",
      button: { label: "Talk to Diyo", href: "/contact", internalLink: true },
    },
  },
  {
    slug: "ai-agents",
    title: "AI Agents",
    eyebrow: "Your knowledge in conversation",
    intro:
      "Assistance built around your knowledge. Create an assistant from your website, documents and FAQs that answers questions around the clock, captures leads and hands conversations to your team when needed.",
    primaryCta: { label: "Explore Diyo Agent Studio", href: "https://agentstudio.diyo.ai/", externalLink: true },
    secondaryCta: { label: "Talk to Diyo", href: "/contact", internalLink: true },
    demo: "agents",
    overview: {
      heading: "From your knowledge to a useful interaction",
      text: "An AI agent turns what your organisation already knows into helpful conversations with customers.",
      points: [
        "Answers grounded in your sources",
        "Captures leads while people are still on the page",
        "Hands over to a human with full context",
      ],
    },
    features: {
      heading: "What your agent does",
      items: [
        { title: "Only says what you taught it", text: "Answers come from your website, documents and FAQs. It will not invent a price or a policy you never set." },
        { title: "Catches leads", text: "Takes a name and number so your team can follow up." },
        { title: "Everyday support", text: "Handles opening hours, services, prices and common questions." },
        { title: "Human handoff", text: "Passes chats to your team when a person is needed." },
      ],
    },
    steps: {
      heading: "From knowledge to agent",
      items: [
        { title: "Your knowledge", text: "Websites, documents and FAQs." },
        { title: "AI agent", text: "Answers grounded in your sources." },
        { title: "Conversation", text: "Customer questions on your website." },
        { title: "A meaningful next step", text: "An answer, a lead or a human handoff." },
      ],
    },
    useCases: {
      heading: "Built for businesses like yours",
      items: [
        { title: "Clinics", text: "Answer from your hours and services, then take a name for a call back." },
        { title: "Stores", text: "Handle product and delivery questions." },
        { title: "Agencies", text: "Qualify enquiries before your team steps in." },
        { title: "Salons", text: "Share services and prices and take booking requests." },
        { title: "Local services", text: "Be available when the office is closed." },
      ],
    },
    conversation: {
      heading: "An agent after hours",
      context: "Illustrative example: clinic, Saturday 11:40pm",
      messages: [
        { from: "user", text: "Do you have anything Saturday? Can someone call me back?" },
        { from: "bot", text: "Saturday's busy, but I can hold 4pm. Can I take your name and number?" },
      ],
      note: "Lead captured: Aisha · Saturday, 4pm",
    },
    faq: [
      {
        question: "Can the agent make things up?",
        answer:
          "It is designed to answer only from the knowledge you give it, and you can review its behaviour before it goes live.",
      },
      {
        question: "What can I teach it?",
        answer: "Your website, documents (PDF, Word, Excel) and a list of FAQs.",
      },
      {
        question: "Where can I use it?",
        answer: "On your website. Agent Studio gives you a single line to paste into your site.",
      },
    ],
    cta: {
      heading: "Build your agent with Agent Studio",
      text: "Teach it your business, put it on your site and wake up to leads.",
      button: { label: "Explore Diyo Agent Studio", href: "https://agentstudio.diyo.ai/", externalLink: true },
    },
  },
  {
    slug: "ai-calling-assistants",
    title: "AI Calling Assistants",
    eyebrow: "Calling & assistance",
    badge: "Solution direction",
    intro:
      "We are exploring structured voice conversations for sharing information, collecting details and following up, with a path to human support.",
    primaryCta: { label: "Talk to Diyo", href: "/contact", internalLink: true },
    demo: "calling",
    overview: {
      heading: "Voice conversations with a clear structure",
      text: "Calling assistants guide each call through predictable steps and bring in a person when it matters.",
      points: [
        "Built on Diyo's Nepali speech technology",
        "Clear steps for every call",
        "A path to a human at any point",
      ],
    },
    features: {
      heading: "What a calling assistant can do",
      items: [
        { title: "Share information", text: "Give callers clear answers about services, timings and processes." },
        { title: "Collect details", text: "Capture names, requests and feedback by voice." },
        { title: "Follow up", text: "Reach out to confirm, remind or check in." },
        { title: "Involve a person", text: "Escalate to your team when a call needs a human." },
      ],
    },
    steps: {
      heading: "A possible service conversation",
      text: "Structured voice call",
      items: [
        { title: "Understand the enquiry", text: "Listen to why the person is calling." },
        { title: "Share information or collect details", text: "Answer the question or capture what your team needs." },
        { title: "Follow up or involve a person", text: "Close the loop, or hand over to someone on your team." },
      ],
    },
    useCases: {
      heading: "Where it could help",
      items: [
        { title: "Public services", text: "Share information and collect citizen requests." },
        { title: "Appointments", text: "Confirm and remind." },
        { title: "Surveys and feedback", text: "Collect responses by voice." },
      ],
    },
    faq: [
      {
        question: "Is this available today?",
        answer:
          "AI Calling Assistants are a solution direction we are exploring. Contact us to discuss your use case.",
      },
      {
        question: "Does it replace my team?",
        answer: "No. It handles structured steps and passes to a person when needed.",
      },
    ],
    cta: {
      heading: "Interested in AI calling?",
      text: "Tell us about the calls you handle and we will explore it together.",
      button: { label: "Get in touch", href: "/contact", internalLink: true },
    },
  },
  {
    slug: "website-assistant",
    title: "Website Assistant",
    eyebrow: "Answer every customer. Even at 2am.",
    intro:
      "Teach it your business, put it on your site and wake up to leads. Build your own website assistant with Diyo Agent Studio, with no developers.",
    primaryCta: { label: "Get started free", href: "https://agentstudio.diyo.ai/", externalLink: true },
    secondaryCta: { label: "Talk to Diyo", href: "/contact", internalLink: true },
    demo: "agents",
    overview: {
      heading: "Live on your site in an afternoon",
      text: "Create a website assistant using your website, documents and FAQs. Answer questions around the clock, capture leads and hand conversations to your team when needed.",
      points: ["No credit card to start", "No developers needed", "You approve before anything goes live"],
    },
    features: {
      heading: "Everything you need",
      items: [
        { title: "Trains from your files", text: "Drop in PDF, Word or Excel files, or let it read your website." },
        { title: "Lead list", text: "Every captured lead is saved so you can follow up." },
        { title: "Tone of voice", text: "Choose a friendly or professional style." },
        { title: "Human handoff", text: "Hand chats to you when needed." },
      ],
    },
    steps: {
      heading: "Live on your site in four steps",
      items: [
        { title: "Sign in with Google", text: "One click with your work account. No forms, no credit card." },
        { title: "Tell us about your business", text: "A few details so the assistant knows who you are." },
        { title: "Let it read your website", text: "Your pages, documents and FAQs become its knowledge." },
        { title: "Paste one line, go live", text: "Add one line to your site and you are live." },
      ],
    },
    useCases: {
      heading: "Every question answered, every lead caught",
      items: [
        { title: "Catch leads", text: "Take a name and number when people ask for a call back." },
        { title: "Sales questions", text: "Answer prices, services and delivery questions." },
        { title: "Everyday support", text: "Share hours, locations and policies." },
      ],
    },
    conversation: {
      heading: "It answers while they are still on the page",
      context: "Illustrative example: clinic, Saturday 11:40pm",
      messages: [
        { from: "user", text: "Do you have anything Saturday? Can someone call me back?" },
        { from: "bot", text: "Saturday's busy, but I can hold 4pm. Can I take your name and number?" },
      ],
      note: "Lead captured: Aisha · Saturday, 4pm",
    },
    trustedBy: {
      heading: "Trusted by",
      names: ["Butwal", "Nepal Tourism Board", "TATA", "UNDP", "Yeti Airlines", "Lalitpur", "Herveda Botanicals"],
    },
    faq: [
      { question: "Do I need developers?", answer: "No. You add a single line to your website." },
      { question: "Does it cost anything to start?", answer: "You can get started free, with no credit card." },
      { question: "Will it invent answers?", answer: "It only says what you taught it, and you approve before anything goes live." },
    ],
    cta: {
      heading: "Put an assistant on your website today",
      text: "Start free with Agent Studio.",
      button: { label: "Get started free", href: "https://agentstudio.diyo.ai/", externalLink: true },
    },
  },
];

export const getSolutionPage = (slug: string) =>
  SOLUTION_PAGES.find((page) => page.slug === slug);
