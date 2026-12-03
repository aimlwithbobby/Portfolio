"use client";

import { motion } from "framer-motion";
import { BlogCard } from "@/components/blog-card";
import { posts } from "@/lib/blog";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#090b0f] px-5 pb-24 pt-16 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-5xl">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
            Writing / Research
          </p>
          <h1 className="mt-4 text-4xl font-medium tracking-[-0.04em] text-neutral-100 sm:text-6xl">
            Notes from the work.
          </h1>
          <p className="mt-4 text-base leading-7 text-neutral-400">
            Ideas, experiments, and lessons from exploring AI and machine
            learning.
          </p>
        </motion.header>

        <section
          aria-label="Articles and research"
          className="grid w-full grid-cols-1 gap-4 md:grid-cols-2"
        >
          {posts.map((post, index) => (
            <BlogCard
              key={post.slug}
              post={post}
              index={index}
              priority={index === 0}
            />
          ))}
        </section>
      </div>
    </main>
  );
}