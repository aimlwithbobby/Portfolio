"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { BlogPost } from "@/lib/blog";
import { ArrowUpRight } from "lucide-react";

export function BlogCard({
  post,
  index = 0,
}: {
  post: BlogPost;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group w-full min-w-0 max-w-[570px]"
    >
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read ${post.title}`}
        className="relative block h-[283px] w-full overflow-hidden rounded-2xl border border-black/10 bg-neutral-900 sm:h-[283px] lg:h-[350px] dark:border-white/10"
      >
        {/* Full background image */}
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

        {/* Bottom content overlay */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-5 sm:p-6">
          {/* Category and date */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-white/80">
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              {post.tag}
            </span>

            <span aria-hidden="true">·</span>

            <time>{post.date}</time>
          </div>

          {/* Blog title */}
          <h3 className="line-clamp-3 max-w-lg text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
            {post.title}
          </h3>

          {/* Bottom action row */}
          <div className="flex w-full items-center justify-between gap-3 border-t border-white/25 pt-3">
            <span className="text-sm text-white/75">
              Read the article
            </span>

            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/40 bg-white px-4 py-2 text-sm font-medium text-black transition-colors group-hover:border-[#4188F6] group-hover:bg-[#4188F6] group-hover:text-white">
              Read Paper
              <ArrowUpRight size={16} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}