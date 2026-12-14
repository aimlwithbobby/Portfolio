"use client";

import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, FileText, GraduationCap, MapPin } from "lucide-react";
import { motion } from "framer-motion";

import { Contact } from "@/components/contact";
import { About } from "@/components/about";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { BlogCard } from "@/components/blog-card";
import { posts } from "@/lib/blog";

function SectionTitle({
  title,
  number,
  label,
}: {
  title: string;
  number: string;
  label: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mb-7 flex items-end justify-between gap-4 border-b border-[#dcd6ca] pb-4 dark:border-white/10"
    >
      <div>
        <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#045B96] dark:text-blue-300">
          {label}
        </p>
        <h2 className="font-['Archivo',sans-serif] text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          {title}
        </h2>
      </div>
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#045B96]/20 bg-[#045B96]/[0.04] font-mono text-[10px] text-[#045B96] dark:border-blue-300/20 dark:bg-blue-300/[0.05] dark:text-blue-300">
        {number}
      </span>
    </motion.div>
  );
}

const experience = [
  {
    date: "AUG — SEP 2026",
    title: "Data Analytics with AI Intern",
    place: "IBM SkillsBuild · Virtual",
  },
  {
    date: "JUN — SEP 2025",
    title: "AI/ML Intern",
    place: "Pantech Prolabs India · Remote · Part-time",
  },
  {
    date: "JUL — AUG 2025",
    title: "Machine Learning Trainee",
    place: "Newus.ai · On-site",
  },
  {
    date: "EXPECTED 2027",
    title:
      "B.Tech, Computer Science with specialization in Artificial Intelligence and Machine Learning",
    place: "CT Group of Institutions, Jalandhar",
    description: "Affiliated with I.K Gujral Punjab Technical University.",
  },
];

function ExperienceTimeline() {
  return (
    <section className="min-w-0 border border-black/20 bg-[#fffefa] p-4 shadow-[0_10px_34px_rgba(16,19,24,0.07)] dark:border-white/10 dark:bg-neutral-950 sm:p-7">
      <SectionTitle
        title="Experience & Education"
        number="01"
        label="Career document"
      />

            <div className="grid gap-3">
        {experience.map((item, index) => {
          const isEducation = item.title.startsWith("B.Tech");
          const ItemIcon = isEducation ? GraduationCap : BriefcaseBusiness;

          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.35, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group border border-black/10 bg-white p-4 transition-[border-color,box-shadow] duration-200 hover:border-[#ff642d]/55 hover:shadow-[0_10px_26px_rgba(16,19,24,0.08)] sm:p-5"
            >
              <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#ff642d]/25 bg-[#fff4ed] text-[#b63f18] transition-colors group-hover:bg-[#ff642d] group-hover:text-white">
                  <ItemIcon size={18} strokeWidth={1.8} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="border border-black/10 bg-[#f7f5ef] px-2 py-1 font-mono text-[9px] font-semibold tracking-[0.08em] text-black sm:text-[10px]">
                      {item.date}
                    </span>
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#b63f18]">
                      {isEducation ? "Education" : "Experience"}
                    </span>
                  </div>

                  <h3 className="mt-2 font-['Archivo',sans-serif] text-base font-semibold leading-snug tracking-tight text-black sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-1 flex items-start gap-1.5 font-['Archivo',sans-serif] text-xs leading-5 text-neutral-600 sm:text-sm">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-[#045B96]" />
                    {item.place}
                  </p>

                  {item.description && (
                    <p className="mt-2 font-['Archivo',sans-serif] text-xs leading-6 text-neutral-700 sm:text-sm">
                      {item.description}
                    </p>
                  )}
                </div>

                <span className="hidden font-mono text-[10px] text-neutral-400 sm:block">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="w-full min-w-0">
      <Hero />
      <About />

      <section className="mt-2 w-full bg-[linear-gradient(125deg,#f8f7f2_0%,#f4f1e9_60%,#eee9df_100%)] px-4 pb-16 pt-8 font-['Archivo',sans-serif] dark:bg-[linear-gradient(135deg,#0d0f12_0%,#141920_60%,#1b120e_100%)] sm:px-6 sm:pb-24 sm:pt-10 lg:px-10 xl:px-12">
        <div className="mx-auto w-full max-w-[1440px]">
          <section
            id="latest-projects"
            className="scroll-mt-24 border border-black/20 bg-[#fffefa] p-4 shadow-[0_10px_34px_rgba(50,40,25,0.07)] transition-shadow duration-300 hover:shadow-[0_16px_42px_rgba(50,40,25,0.1)] dark:border-white/10 dark:bg-neutral-950 sm:p-7"
          >
            <SectionTitle
              title="Latest Projects"
              number="01"
              label="Selected work"
            />
            <ProjectGrid limit={4} showFilters={false} />
          </section>

          <section
            id="latest-blog"
            className="mt-10 scroll-mt-24 border border-black/20 bg-[#fffefa] p-4 shadow-[0_10px_34px_rgba(50,40,25,0.07)] transition-shadow duration-300 hover:shadow-[0_16px_42px_rgba(50,40,25,0.1)] dark:border-white/10 dark:bg-neutral-950 sm:p-7"
          >
            <SectionTitle
              title="Latest from Blog"
              number="02"
              label="Reading room"
            />

            <div className="grid grid-cols-1 justify-items-center gap-5 md:grid-cols-2">
              {posts.slice(0, 2).map((post, index) => (
                <BlogCard key={post.slug} post={post} index={index} />
              ))}
            </div>

            <div className="mt-7 flex justify-center border-t border-[#e7e0d5] pt-5 dark:border-white/10 sm:justify-start">
              <Link
                href="/blog"
                className="group inline-flex items-center gap-2 border border-[#045B96]/25 bg-[#045B96]/[0.04] px-4 py-2.5 text-sm font-medium text-[#045B96] transition-colors hover:border-[#045B96] hover:bg-[#045B96] hover:text-white dark:border-blue-300/20 dark:text-blue-300 dark:hover:bg-blue-300 dark:hover:text-slate-950"
              >
                <FileText size={15} />
                View all articles
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </section>

          <div
            id="experience-contact"
            className="mt-10 grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-2"
          >
            <ExperienceTimeline />

            <section
              id="contact"
              className="min-w-0 scroll-mt-24 border border-black/20 bg-[#fffefa] p-5 shadow-[0_8px_28px_rgba(50,40,25,0.05)] dark:border-white/10 dark:bg-neutral-950 sm:p-7"
            >
              <SectionTitle title="Contact" number="03" label="Get in touch" />
              <Contact />
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}