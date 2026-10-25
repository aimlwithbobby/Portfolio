
"use client";
import { Contact } from "@/components/contact";
import { About } from "@/components/about";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { BlogCard } from "@/components/blog-card";
import { posts } from "@/lib/blog";

type ResearchItem = { title: string; desc: string };
type NoteItem = { title: string; desc: string };

const researchItems: ResearchItem[] = [];
const notes: NoteItem[] = [];

function SectionTitle({ title }: { title: string }) {
  const isLatestProjects = title === "Latest Projects";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="mb-8 flex flex-col items-start"
    >
      <h2
        className={`text-2xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 sm:text-3xl ${
          isLatestProjects ? "font-sans" : "font-sans"
        }`}
      >
        {title}
      </h2>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
        className="mt-4 h-px w-[120px] origin-left bg-neutral-300/80 dark:bg-white/15"
      />
    </motion.div>
  );
}

function PreviewGrid({
  items,
}: {
  items: { title: string; desc: string }[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <article
          key={item.title}
          className="rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:hover:border-white/20 dark:hover:bg-white/[0.085]"
        >
          <h3 className="text-base font-semibold text-[#045b96] dark:text-slate-100">
            {item.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {item.desc}
          </p>
        </article>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="w-full min-w-0">
      {/* Hero */}
      <Hero />

      {/* About Me */}
      <About />

      <section className="mt-2 w-full px-4 pb-20 pt-4 sm:px-6 sm:pt-6 lg:px-10 xl:px-12">
        {/* Latest Projects */}
        <div
          id="latest-projects"
          className="mx-auto mt-1 w-full max-w-none scroll-mt-24"
        >
          <SectionTitle title="Latest Projects" />
          <ProjectGrid limit={4} showFilters={false} />
        </div>

        {/* Latest Blog */}
        <div
          id="latest-blog"
          className="mx-auto mt-12 w-full max-w-none scroll-mt-24"
        >
          <SectionTitle title="Latest from Blog" />

          <div className="flex flex-wrap justify-start gap-3.5">
            {posts.slice(0, 2).map((post, index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>

          {/* View all blog posts */}
          <div className="mt-6">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-800 transition hover:text-[#0a5ea8] dark:text-slate-100 dark:hover:text-[#93c5fd]"
            >
              View all posts
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
        <Contact />

      </section>
    </main>
  );
}
