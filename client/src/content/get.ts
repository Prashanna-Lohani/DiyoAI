// Server-side getters for the editable page collections (blog, docs, solutions,
// services). Each returns the defaults from the code with the admin's
// saved edits applied.
import { BLOG_POSTS, type BlogPost } from "./blog";
import { fetchBlogPosts, getDoc } from "./cms";
import { RELEASES, type Release } from "./docs";
import { SERVICE_PAGES, type ServicePage } from "./services-pages";
import { SOLUTION_PAGES, type SolutionPage } from "./solutions-pages";

// The backend only returns published posts to the public. If it cannot be
// reached the built-in posts are shown instead, so the blog never goes blank.
export const getBlogPosts = async (): Promise<BlogPost[]> =>
  (await fetchBlogPosts<BlogPost>()) ??
  BLOG_POSTS.filter((post) => (post.status ?? "published") === "published");

export const getBlogPost = async (slug: string) =>
  (await getBlogPosts()).find((post) => post.slug === slug);

export const getReleases = async (): Promise<Release[]> =>
  (await getDoc("docs", { releases: RELEASES })).releases;

export const getSolutionPages = async (): Promise<SolutionPage[]> =>
  (await getDoc("solution-pages", { pages: SOLUTION_PAGES })).pages;

export const getSolutionPage = async (slug: string) =>
  (await getSolutionPages()).find((page) => page.slug === slug);

export const getServicePages = async (): Promise<ServicePage[]> =>
  (await getDoc("service-pages", { pages: SERVICE_PAGES })).pages;

export const getServicePage = async (slug: string) =>
  (await getServicePages()).find((page) => page.slug === slug);
