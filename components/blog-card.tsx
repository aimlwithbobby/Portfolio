"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

export function BlogCard({
  post,
  index = 0,
  priority = false,
  compact = false,
}: {
  post: BlogPost;
  index?: number;
  priority?: boolean;
  compact?: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className={
        compact
          ? "h-[285px] w-[485px] shrink-0 snap-start"
          : "w-full min-w-0"
      }
    >
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read ${post.title}`}
        className={`group ${
          compact ? "flex flex-col rounded-2xl" : "block rounded-3xl"
        } h-full overflow-hidden border border-white/[0.08] bg-white/[0.025] transition-colors hover:border-blue-300/25 hover:bg-white/[0.04]`}
      >
        <div
          className={`relative overflow-hidden bg-neutral-900 ${
            compact ? "h-[112px] shrink-0" : "aspect-[16/9]"
          }`}
        >
          <Image
            src={post.image}
            alt={`${post.title} cover`}
            fill
            priority={priority}
            sizes={compact ? "485px" : "(max-width: 768px) 100vw, 50vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        <div
          className={
            compact
              ? "flex min-h-0 flex-1 flex-col p-4 sm:p-5"
              : "p-5 sm:p-6"
          }
        >
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500">
            <span className="text-blue-300">{post.tag}</span>
            <span aria-hidden="true">·</span>
            <time>{post.date}</time>
          </div>

          <h2
            className={
              compact
                ? "mt-2 line-clamp-2 text-base font-medium leading-snug tracking-tight text-neutral-100 transition-colors group-hover:text-blue-100 sm:text-lg"
                : "mt-3 line-clamp-2 text-lg font-medium leading-snug tracking-tight text-neutral-100 transition-colors group-hover:text-blue-100 sm:text-xl"
            }
          >
            {post.title}
          </h2>

          <div
            className={`${
              compact ? "mt-auto pt-3" : "mt-5 pt-4"
            } flex items-center justify-between border-t border-white/[0.07] text-sm`}
          >
            <span className="text-neutral-500">Read article</span>
            <span className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors group-hover:text-blue-200">
              Read more
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
