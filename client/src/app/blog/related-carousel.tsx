"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

import { formatDate, type BlogPost } from "@/content/blog";

import { HotBadge, ViewCount, cardClasses } from "./post-stats";

const GRADIENTS = [
  "from-[#2473cc] to-[#6fb1f5]",
  "from-[#1b5aa5] to-[#4f9be0]",
  "from-[#3a86d8] to-[#9ccbf7]",
];

export function RelatedCarousel({ posts }: { posts: BlogPost[] }) {
  const track = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold text-foreground">Keep reading</h2>
        <div className="flex gap-2">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => scroll(dir)}
              aria-label={dir === -1 ? "Previous posts" : "Next posts"}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {dir === -1 ? <FiArrowLeft /> : <FiArrowRight />}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={track}
        className="-mx-6 mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-8 [scrollbar-width:none] md:-mx-8 md:px-8 lg:-mx-12 lg:px-12 [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post, i) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: Math.min(i, 3) * 0.08 }}
            whileHover={{ y: -8 }}
            className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <Link
              href={`/blog/${post.slug}`}
              className={cardClasses(post.hot)}
            >
              <div className="relative h-40 overflow-hidden">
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
                <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">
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
    </div>
  );
}
