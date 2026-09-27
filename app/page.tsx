"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      className="mb-8 flex flex-col items-start"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 sm:text-3xl">
        {title}
      </h2>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
        className="mt-4 h-[1px] w-[120px] origin-left bg-neutral-300/80 dark:bg-white/15"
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
          <div className="-ml-2 sm:-ml-4">
            <SectionTitle title="Latest Projects" />
          </div>
          <ProjectGrid limit={2} columns={3} />
        </div>

        <div
          id="latest-blog"
          className="container mr-auto ml-0 mt-12 max-w-[600px] scroll-mt-24"
        >
          <div className="-ml-2 sm:-ml-4">
            <SectionTitle title="Latest from Blog" />
          </div>

          <div className="space-y-4">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="flex min-h-[180px] w-full overflow-hidden rounded-[16px] border border-[#DEDEDE] bg-[#EBEEEF] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d8dcdd] hover:bg-[#e3e7e8] hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/[0.055] dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.085] dark:hover:shadow-[0_12px_35px_rgba(15,23,42,0.45)]"
              >
                <div className="relative w-[38%] shrink-0 sm:w-[160px]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-base font-semibold leading-snug tracking-tight text-[#0a5ea8] dark:text-slate-100">
                      {post.title}
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-6 text-neutral-700 dark:text-slate-300">
                      {post.date}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="rounded-full border border-white/60 bg-white/70 px-2.5 py-0.5 text-xs text-[#0a5ea8] dark:border-white/10 dark:bg-white/[0.055] dark:text-slate-300">
                        {post.tag}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 transition hover:text-[#0a5ea8] dark:text-slate-100 dark:hover:text-white"
                    >
                      Read post
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div
          id="latest-research"
          className="container mt-12 max-w-[1000px] scroll-mt-24"
        >
          <div className="-ml-2 sm:-ml-4">
            <SectionTitle title="Latest from Research" />
          </div>
          <PreviewGrid items={researchItems} />
        </div>

        <div
          id="latest-notes"
          className="container mt-12 max-w-[1000px] scroll-mt-24"
        >
          <div className="-ml-2 sm:-ml-4">
            <SectionTitle title="Latest from Notes" />
          </div>
          <PreviewGrid items={notes} />
        </div>

      </section>
    </main>
  );
}