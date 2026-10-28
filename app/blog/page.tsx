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
          <header className="mb-10 text-center animate-fade-up">
          <h1 className="text-4xl font-['Archivo',sans-serif] tracking-tight sm:text-5xl">
            Writing, Research & Blogs
          </h1>
        </header>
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

       
      </div>
    </main>
  );
}