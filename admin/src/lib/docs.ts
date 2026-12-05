// Everything the admin can edit. Each entry maps to one JSON file that the
// website reads (client/src/content/data/<key>.json) on top of its defaults.
import { DEFAULT_CONTENT } from "@client/content/defaults";
import { BLOG_POSTS } from "@client/content/blog";
import { RELEASES } from "@client/content/docs";
import { DEFAULT_PRESERVATION_PAGE } from "@client/content/preservation-page";
import { SERVICE_PAGES } from "@client/content/services-pages";
import { SOLUTION_PAGES } from "@client/content/solutions-pages";

export type Panel = { title: string; keys: string[] };

export type DocDef = {
  key: string;
  label: string;
  group: string;
  description: string;
  /** Custom editor page; otherwise the generic form at /content/<key> is used. */
  href?: string;
  defaults: () => Record<string, unknown>;
  /** Splits the top-level fields into titled panels; the rest go under "Other". */
  panels?: Panel[];
};

const { page } = DEFAULT_CONTENT;

export const DOCS: DocDef[] = [
  {
    key: "settings",
    label: "Navbar & Footer",
    group: "Site",
    description: "The menu with its dropdowns, the header button, the footer text, contact details and site-wide settings.",
    defaults: () => ({ ...DEFAULT_CONTENT.settings }),
    panels: [
      { title: "Navbar", keys: ["navCta", "nav"] },
      { title: "Footer", keys: ["footer", "contact"] },
      { title: "Site & brand", keys: ["siteTitle", "siteDescription", "primaryColor", "banner", "logo", "logoDark", "favicon"] },
    ],
  },
  { key: "hero", label: "Hero", group: "Home page", description: "The first section of the home page.", defaults: () => ({ ...DEFAULT_CONTENT.hero }) },
  { key: "home-layout", label: "Section order", group: "Home page", description: "Show, hide and reorder the home page sections.", defaults: () => ({ layout: page.layout }) },
  { key: "home-milestones", label: "Milestones", group: "Home page", description: "The statistics row.", defaults: () => ({ ...page.milestones }) },
  { key: "home-services", label: "Language Services", group: "Home page", description: "Service cards on the home page and the shared service-page text.", defaults: () => ({ ...page.services }) },
  { key: "home-clients", label: "Clients & Partners", group: "Home page", description: "Client and partner names (logos are managed in code).", defaults: () => ({ ...page.clients }) },
  { key: "home-solutions", label: "Language Solutions", group: "Home page", description: "Solution cards and the demo text used on the solution pages.", defaults: () => ({ ...page.solutions }) },
  { key: "home-preservation", label: "Language Preservation", group: "Home page", description: "The preservation section on the home page.", defaults: () => ({ ...page.preservation }) },
  { key: "home-awards", label: "Awards", group: "Home page", description: "Awards and recognitions.", defaults: () => ({ ...page.awards }) },
  { key: "home-news", label: "In the news", group: "Home page", description: "Press coverage.", defaults: () => ({ ...page.news }) },
  { key: "home-testimonials", label: "Testimonials", group: "Home page", description: "Customer quotes.", defaults: () => ({ ...page.testimonials }) },

  { key: "preservation-page", label: "Language Preservation page", group: "Pages", description: "The full /language-preservation page.", defaults: () => ({ ...DEFAULT_PRESERVATION_PAGE }) },
  { key: "service-pages", label: "Service pages", group: "Pages", description: "Steps and use cases for each /services/… page.", defaults: () => ({ pages: SERVICE_PAGES }) },
  { key: "solution-pages", label: "Solution pages", group: "Pages", description: "Every /solutions/… page: features, steps, FAQ and more.", defaults: () => ({ pages: SOLUTION_PAGES }) },
  { key: "blog", label: "Blog posts", group: "Pages", href: "/blog", description: "Add, edit and remove blog posts.", defaults: () => ({ posts: BLOG_POSTS }) },
  { key: "contact", label: "Contact us", group: "Pages", href: "/contact", description: "Choose which email addresses receive the messages sent from the Contact us page, and read them here.", defaults: () => ({}) },
  { key: "docs", label: "Developers & Docs", group: "Pages", description: "Release notes by version.", defaults: () => ({ releases: RELEASES }) },
];

export const GROUPS = ["Site", "Home page", "Pages"] as const;

export const getDocDef = (key: string) => DOCS.find((doc) => doc.key === key);
