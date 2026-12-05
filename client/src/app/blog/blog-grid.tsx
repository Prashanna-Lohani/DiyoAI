"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

import { formatDate, type BlogPost } from "@/content/blog";

import { HotBadge, ViewCount, cardClasses } from "./post-stats";

const GRADIENTS = [
  "from-[#2473cc] to-[#6fb1f5]",
  "from-[#1b5aa5] to-[#4f9be0]",
  "from-[#3a86d8] to-[#9ccbf7]",
];

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="mx-auto grid max-w-312 grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, i) => (
        <motion.div
          key={post.slug}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: (i % 3) * 0.1, ease: "easeOut" }}
          whileHover={{ y: -8 }}
          className="h-full"
        >
          <Link
            href={`/blog/${post.slug}`}
            className={cardClasses(post.hot)}
          >
            <div className="relative h-44 overflow-hidden">
              {post.image ? (
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className={`h-full bg-linear-to-br ${GRADIENTS[i % GRADIENTS.length]} transition-transform duration-700 group-hover:scale-110`}
                />
              )}
              <span className="absolute top-4 left-4 rounded-full bg-card/90 px-3 py-1 text-xs font-bold text-primary">
                {post.category}
              </span>
              {post.hot ? <HotBadge className="absolute top-4 right-4" /> : null}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h2 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                {post.title}
              </h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {post.excerpt}
              </p>
              <div className="mt-5 flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {formatDate(post.date)}
                  <ViewCount views={post.views} />
                </span>
                <FiArrowRight className="size-4 text-primary transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
