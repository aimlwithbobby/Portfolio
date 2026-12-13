"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  FileText,
  X,
} from "lucide-react";
import type { BlogPost } from "@/lib/blog";

type BlogCardProps = {
  post: BlogPost;
  index?: number;
};

export function BlogCard({ post, index = 0 }: BlogCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35, delay: index * 0.05 }}
        className="group w-full min-w-0 max-w-[540px]"
      >
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`View document: ${post.title}`}
          className="relative block w-full overflow-hidden border border-red-200 bg-[#f4f1ed] p-3 text-left shadow-[0_8px_24px_rgba(40,20,20,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-red-400 hover:shadow-[0_20px_45px_rgba(127,29,29,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:border-red-950 dark:bg-[#171313] dark:hover:border-red-800"
        >
          <div className="relative grid min-h-[260px] grid-cols-[minmax(0,1fr)_120px] overflow-hidden border border-black/[0.07] bg-[#fffefa] dark:border-white/[0.08] dark:bg-neutral-950 sm:min-h-[285px] sm:grid-cols-[minmax(0,1fr)_150px]">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-red-600 transition-colors group-hover:bg-red-500" />

            <div className="flex min-w-0 flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-['Archivo',sans-serif] text-[10px] font-bold uppercase tracking-[0.16em] text-red-700 dark:text-red-400">
                  <FileText size={16} />
                  PDF document
                </span>

                <span className="border border-red-200 bg-red-50 px-2 py-1 font-['Archivo',sans-serif] text-[9px] font-bold uppercase tracking-wider text-red-700 dark:border-red-950 dark:bg-red-950/40 dark:text-red-300">
                  Read
                </span>
              </div>

              <p className="mt-5 font-['Archivo',sans-serif] text-[10px] font-semibold uppercase tracking-[0.15em] text-black/45 dark:text-white/45">
                {post.tag}
              </p>

              <h3 className="mt-2 line-clamp-3 font-['Archivo',sans-serif] text-lg font-semibold leading-snug tracking-tight text-neutral-900 transition-colors group-hover:text-red-800 dark:text-white dark:group-hover:text-red-300 sm:text-xl">
                {post.title}
              </h3>

              <div className="mt-4 space-y-2" aria-hidden="true">
                <div className="h-1.5 w-full max-w-[260px] rounded-full bg-black/[0.07] dark:bg-white/[0.09]" />
                <div className="h-1.5 w-[88%] max-w-[230px] rounded-full bg-black/[0.07] dark:bg-white/[0.09]" />
                <div className="h-1.5 w-[70%] max-w-[190px] rounded-full bg-black/[0.07] dark:bg-white/[0.09]" />
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-black/10 pt-4 dark:border-white/10">
                <span className="inline-flex items-center gap-1.5 font-['Archivo',sans-serif] text-xs text-black/55 dark:text-white/55">
                  <CalendarDays size={13} />
                  <time>{post.date}</time>
                </span>

                <span className="inline-flex items-center gap-1.5 font-['Archivo',sans-serif] text-xs font-semibold text-red-700 transition-colors group-hover:text-red-500 dark:text-red-400">
                  View document
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </div>

            <div className="relative m-3 ml-0 overflow-hidden border border-black/10 bg-[#f0ece8] dark:border-white/10 dark:bg-white/[0.04]">
              {post.image ? (
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="150px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-red-700 dark:text-red-400">
                  <FileText size={42} strokeWidth={1.2} />
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-3 pt-10">
                <span className="font-['Archivo',sans-serif] text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                  Article
                </span>
              </div>

              <div className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-b border-l border-black/10 bg-[#fffefa] [clip-path:polygon(0_0,100%_100%,0_100%)] dark:border-white/10 dark:bg-neutral-950" />
            </div>
          </div>
        </button>
      </motion.article>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={post.title}
              className="relative h-[94vh] w-full max-w-6xl overflow-hidden border border-white/15 bg-white shadow-2xl"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close document"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center border border-black/10 bg-white/95 text-black transition-colors hover:border-red-500 hover:text-red-700"
              >
                <X size={20} />
              </button>

              <iframe
                key={post.slug}
                src={`/blog/${post.slug}?embed=1`}
                title={post.title}
                className="h-full w-full border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}