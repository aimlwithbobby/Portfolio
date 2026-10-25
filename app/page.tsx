
"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { Contact } from "@/components/contact";
import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { BlogCard } from "@/components/blog-card";
import { posts } from "@/lib/blog";

function SectionTitle({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="mb-8 flex flex-col items-start"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 sm:text-3xl">
        {title}
      </h2>

      <div className="mt-4 h-px w-[100px] bg-[#045B96]" />
    </motion.div>
  );
}

const experience = [
  {
    date: "AUG — SEP 2026",
    title: "Data Analytics with AI Intern",
    place: "IBM SkillsBuild · Virtual",
    description:
      "Working on customer churn analysis, predictive analytics, and data-driven insights.",
  },
  {
    date: "JUN — SEP 2025",
    title: "AI/ML Intern",
    place: "Pantech Prolabs India · Remote",
    description:
      "Completed 30+ practical projects across machine learning, deep learning, and computer vision.",
  },
  {
    date: "JUL — AUG 2025",
    title: "Machine Learning Trainee",
    place: "Newus.ai · On-site",
    description:
      "Practical training in Python, data analysis, and machine learning fundamentals.",
  },
  {
    date: "2024 — PRESENT",
    title: "AI/ML Projects",
    place: "Personal & Academic",
    description:
      "Building RAG assistants, computer vision systems, and practical AI applications.",
  },
  {
    date: "EXPECTED 2027",
    title: "B.Tech, Computer Science",
    place: "AI & ML · CT Group of Institutions",
    description:
      "Computer Science and Engineering, affiliated with IKG Punjab Technical University.",
  },
];

function ExperienceTimeline() {
  return (
    <section className="min-w-0">
      <SectionTitle title="Experience & Education" />

      <p className="mb-8 max-w-md text-sm leading-6 text-neutral-600 dark:text-neutral-400">
        My journey across artificial intelligence, data, and software development.
      </p>

      <div className="relative ml-1 border-l border-[#045B96]/40">
        {experience.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
            className="relative pb-8 pl-5 last:pb-0"
          >
            <span className="absolute -left-[5px] top-[5px] h-[9px] w-[9px] border border-[#045B96] bg-white dark:bg-neutral-950" />

            <p className="mb-2 font-sans text-[11px] font-medium tracking-[0.12em] text-[#045B96]">
              {item.date}
            </p>

            <h3 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-lg">
              {item.title}
            </h3>

            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              {item.place}
            </p>

            <p className="mt-2 max-w-md text-sm leading-6 text-neutral-600 dark:text-neutral-400">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="w-full min-w-0">
      <Hero />

      <About />

      <section className="mt-2 w-full px-4 pb-20 pt-4 sm:px-6 sm:pt-6 lg:px-10 xl:px-12">
        {/* Latest Projects */}
        <div
          id="latest-projects"
          className="mx-auto mt-1 w-full scroll-mt-24"
        >
          <SectionTitle title="Latest Projects" />
          <ProjectGrid limit={4} showFilters={false} />
        </div>

        {/* Latest Blog */}
        <div
          id="latest-blog"
          className="mx-auto mt-14 w-full scroll-mt-24"
        >
          <SectionTitle title="Latest from Blog" />

          <div className="flex flex-wrap justify-start gap-3.5">
            {posts.slice(0, 2).map((post, index) => (
              <BlogCard key={post.slug} post={post} index={index} />
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 transition-colors hover:text-[#045B96] dark:text-neutral-300"
            >
              View all posts
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Experience on the left, Contact on the right */}
        <div
          id="experience-contact"
          className="mx-auto mt-20 grid w-full grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-12"
        >
          <ExperienceTimeline />

          <div id="contact" className="min-w-0 scroll-mt-24">
            <Contact />
          </div>
        </div>
      </section>
    </main>
  );
}
