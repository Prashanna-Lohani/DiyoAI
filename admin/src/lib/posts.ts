import type { BlogPost } from "@client/content/blog";

import { getDocDef } from "./docs";
import { readEffective, writeOverride } from "./store";

export async function getPosts(): Promise<BlogPost[]> {
  const doc = getDocDef("blog")!;
  const { value } = await readEffective(doc);
  return (value.posts as BlogPost[]) ?? [];
}

export const savePosts = (posts: BlogPost[]) => writeOverride("blog", { posts });

export { slugify } from "./slug";
