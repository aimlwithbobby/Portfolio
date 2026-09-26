"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";

const blogPosts = [
  {
    title: "Pattern Recognition: The Skill That Runs Everything",
    tag: "AI",
    date: "April 20, 2026",
    image: "/pattern_recoginition.png",
    slug: "pattern-recognition",
  },
];

type ResearchItem = { title: string; desc: string };
type NoteItem = { title: string; desc: string };

const researchItems: ResearchItem[] = [];
const notes: NoteItem[] = [];

function SectionTitle({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="mb-8 flex flex-col items-center"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 sm:text-3xl">
        {title}
      </h2>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
        className="mt-4 h-[1px] w-[120px] origin-center bg-neutral-300/80 dark:bg-white/15"
      />
    </motion.div>
  );
}

function PreviewGrid({
  items,
}: {
  items: {
    title: string;
    desc: string;
  }[];
}) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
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
    <main>
      <Hero />

      <section className="mt-2 px-4 pt-4 pb-20 sm:px-6 sm:pt-6">

        <div
          id="latest-projects"
          className="container mt-1 max-w-[1000px] scroll-mt-24"
        >
          <SectionTitle title="Latest Projects" />
          <ProjectGrid limit={2} columns={3} />
        </div>

        <div
          id="latest-blog"
          className="container mt-12 max-w-[500px] scroll-mt-24"
        >
          <SectionTitle title="Latest from Blog" />

          <div className="space-y-5">
            {blogPosts.map((post) => (
              <Link
                key={post.title}
                href={`/blog/${post.slug}`}
                className="group relative mx-auto block h-[240px] w-full max-w-[650px] overflow-hidden rounded-2xl bg-neutral-100 shadow-[0_8px_28px_rgba(0,0,0,0.08)] transition hover:shadow-md dark:border dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none dark:hover:border-white/20 dark:hover:shadow-[0_14px_40px_rgba(15,23,42,0.45)]"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.2px] dark:bg-black/45" />

                <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                  <p className="text-xs text-white/80">{post.date}</p>

                  <h3 className="text-xl font-semibold leading-snug">
                    {post.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div
          id="latest-research"
          className="container mt-12 max-w-[1000px] scroll-mt-24"
        >
          <SectionTitle title="Latest from Research" />
          <PreviewGrid items={researchItems} />
        </div>

        <div
          id="latest-notes"
          className="container mt-12 max-w-[1000px] scroll-mt-24"
        >
          <SectionTitle title="Latest from Notes" />
          <PreviewGrid items={notes} />
        </div>

      </section>
    </main>
  );
}