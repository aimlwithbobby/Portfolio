"use client";

import { motion } from "framer-motion";
import { BlogCard } from "@/components/blog-card";
import { posts } from "@/lib/blog";

export default function BlogPage() {
  return (
    <main className="min-h-screen w-full px-4 pb-24 pt-10 sm:px-6 sm:pt-14 lg:px-10">
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Heading */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10 flex flex-col items-center text-center"
        >
          <span className="fx-label">Writing</span>

          <h1
            className="fx-title mt-3"
            style={{ fontSize: "clamp(32px, 5vw, 46px)" }}
          >
            Blog
          </h1>

          <div className="mt-5 h-px w-[120px] bg-gradient-to-r from-transparent via-[#3b82f6] to-transparent" />
        </motion.header>

        {/* Two-column blog grid */}
        <section className="grid w-full grid-cols-1 items-start gap-5 md:grid-cols-2">
          {posts.map((post, index) => (
            <BlogCard
              key={post.slug}
              post={post}
              index={index}
            />
          ))}
        </section>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-12 text-center"
        >
          <span className="fx-label opacity-60">
            [ earlier posts ]
          </span>
        </motion.div>
      </div>
    </main>
  );
}