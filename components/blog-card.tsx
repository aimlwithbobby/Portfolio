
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
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className="group w-full min-w-0 max-w-[540px]"
    >
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read ${post.title}`}
        className="relative block h-[250px] font-['Archivo',sans-serif] w-full overflow-hidden border border-black/10 bg-neutral-900 sm:h-[265px] lg:h-[310px] dark:border-white/10"
      >
        <img
          src={post.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <div className="absolute inset-0 bg-gradient-to-t font-['Archivo',sans-serif] from-black/90 via-black/25 to-transparent" />

        <div className="absolute inset-x-0  font-['Archivo',sans-serif] bottom-0 flex flex-col items-start gap-3 p-4 sm:p-5">
          <div className="flex flex-wrap font-['Archivo',sans-serif] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white/75">
            <span>{post.tag}</span>
            <span aria-hidden="true">·</span>
            <time>{post.date}</time>
          </div>

          <h3 className="line-clamp-2 font-['Archivo',sans-serif] max-w-lg text-lg font-medium leading-snug tracking-tight text-white sm:text-xl">
            {post.title}
          </h3>

          <div className="flex w-full font-['Archivo',sans-serif] items-center justify-between border-t border-white/25 pt-3">
            <span className="text-xs text-white/70 sm:text-sm">
              Read article
            </span>

            <span className="inline-flex font-['Archivo',sans-serif] items-center gap-1.5 text-sm font-medium text-white transition-colors group-hover:text-[#045B96]">
              Read more
              <ArrowUpRight
                size={16}
                className="transition-transform font-['Archivo',sans-serif] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
