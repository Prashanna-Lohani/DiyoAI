// Server-side getters for the editable page collections (blog, docs, solutions,
// services, pricing). Each returns the defaults from the code with the admin's
// saved edits applied.
import { BLOG_POSTS, type BlogPost } from "./blog";
import { getDoc } from "./cms";
import { RELEASES, type Release } from "./docs";
import { DEFAULT_PRICING, type PricingDoc } from "./pricing";
import { SERVICE_PAGES, type ServicePage } from "./services-pages";
import { SOLUTION_PAGES, type SolutionPage } from "./solutions-pages";

// Drafts and archived posts are kept out of the website.
export const getBlogPosts = (): BlogPost[] =>
  getDoc("blog", { posts: BLOG_POSTS }).posts.filter(
    (post) => (post.status ?? "published") === "published",
  );

export const getBlogPost = (slug: string) =>
  getBlogPosts().find((post) => post.slug === slug);

export const getReleases = (): Release[] =>
  getDoc("docs", { releases: RELEASES }).releases;

export const getSolutionPages = (): SolutionPage[] =>
  getDoc("solution-pages", { pages: SOLUTION_PAGES }).pages;

export const getSolutionPage = (slug: string) =>
  getSolutionPages().find((page) => page.slug === slug);

export const getServicePages = (): ServicePage[] =>
  getDoc("service-pages", { pages: SERVICE_PAGES }).pages;

export const getServicePage = (slug: string) =>
  getServicePages().find((page) => page.slug === slug);

export const getPricing = (): PricingDoc => getDoc("pricing", DEFAULT_PRICING);
