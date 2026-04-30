"use client";

import { useState } from "react";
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

const skillSnapshot = [
  {
    title: "Programming",
    badge: "5+ Languages",
    skills: [
      ["Python", 95],
      ["Java", 85],
      ["C/C++", 75],
      ["MATLAB", 99],
      ["R", 90],
      ["SQL", 80],
    ],
  },
  {
    title: "AI & ML",
    badge: "8+ Models",
    skills: [
      ["Machine Learning", 80],
      ["XGBoost", 85],
      ["Random Forest", 88],
      ["RAG", 82],
      ["Scikit-learn", 90],
      ["PyTorch", 78],
    ],
  },
  {
    title: "Vision",
    badge: "92% Accuracy",
    skills: [
      ["YOLOv8", 92],
      ["OpenCV", 90],
      ["Detection", 93],
      ["Image Processing", 88],
      ["Real-time", 85],
    ],
  },
  {
    title: "Data",
    badge: "90% Expert",
    skills: [
      ["Pandas", 95],
      ["NumPy", 93],
      ["Matplotlib", 90],
      ["Plotly", 85],
      ["Power BI", 80],
    ],
  },
  {
    title: "Full Stack",
    badge: "Full Stack",
    skills: [
      ["React", 75],
      ["FastAPI", 75],
      ["Flask", 80],
      ["Node.js", 65],
      ["REST APIs", 85],
    ],
  },
  {
    title: "Cloud",
    badge: "Cloud Ready",
    skills: [
      ["AWS", 65],
      ["GitHub", 90],
      ["Docker", 55],
      ["CI/CD", 60],
      ["Firebase", 70],
    ],
  },
];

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

function ViewSkillsPill() {
  return (
    <Link
      href="/skills"
      className="group relative inline-flex items-center overflow-hidden rounded-full border border-blue-400/40 bg-blue-400/10 px-4 py-2 text-xs font-semibold text-[#045b96] backdrop-blur-sm transition-all duration-300 hover:border-blue-400/60 hover:bg-blue-400/20 hover:shadow-[0_0_20px_rgba(55,131,167,0.25)] dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-white/20 dark:hover:bg-white/[0.1] dark:hover:shadow-none"
    >
      <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[45%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent animate-[shine_2.5s_ease-in-out_infinite]" />
      <span className="relative z-10">View all Tech skills →</span>
    </Link>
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

function SkillSnapshot() {
  const [allOpen, setAllOpen] = useState(false);

  return (
    <div className="group/skills grid gap-3 lg:grid-cols-6">
      {skillSnapshot.map((group, index) => {
        const visibleSkills = allOpen ? group.skills : group.skills.slice(0, 4);

        return (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.2 + index * 0.08,
              ease: "easeOut",
            }}
            className="flex min-h-[255px] flex-col justify-between rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-sm dark:border-white/10 dark:bg-white/[0.055] dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.085] dark:hover:shadow-[0_14px_40px_rgba(15,23,42,0.45)]"
          >
            <div>
              <h3 className="text-sm font-semibold text-[#045b96] dark:text-slate-100">
                {group.title}
              </h3>

              <div className="mt-4 space-y-3">
                {visibleSkills.map(([name, value]) => (
                  <div key={name}>
                    <div className="mb-1 flex justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <span className="truncate">{name}</span>
                      <span className="font-semibold text-[#045b96] dark:text-slate-100">
                        {value}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-white/70 dark:bg-white/[0.08]">
                      <div
                        className="h-full origin-left scale-x-0 rounded-full bg-[#045b96] transition-transform duration-700 group-hover/skills:scale-x-100 dark:bg-slate-200"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAllOpen((prev) => !prev)}
              className="group relative mt-4 w-fit overflow-hidden rounded-full border border-blue-400/40 bg-blue-400/10 px-3 py-1 text-[11px] font-semibold text-[#045b96] backdrop-blur-sm transition-all duration-300 hover:border-blue-400/60 hover:bg-blue-400/20 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-white/20 dark:hover:bg-white/[0.1]"
            >
              <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[45%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent animate-[shine_2.5s_ease-in-out_infinite]" />
              <span className="relative z-10">
                {allOpen ? "Show less" : group.badge}
              </span>
            </button>
          </motion.article>
        );
      })}
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className="mt-2 px-4 pt-4 pb-20 sm:px-6 sm:pt-6">
        <div id="skills-preview" className="container max-w-[1320px] scroll-mt-24">
          <SectionTitle title="Skills Snapshot" />

          <div className="-mt-4 mb-6 flex justify-center">
            <ViewSkillsPill />
          </div>

          <SkillSnapshot />
        </div>

        <div id="latest-projects" className="container mt-12 max-w-[1000px] scroll-mt-24">
          <SectionTitle title="Latest Projects" />
          <ProjectGrid limit={2} columns={2} />
        </div>

        <div id="latest-blog" className="container mt-12 max-w-[500px] scroll-mt-24">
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

        <div id="latest-research" className="container mt-12 max-w-[1000px] scroll-mt-24">
          <SectionTitle title="Latest from Research" />
          <PreviewGrid items={researchItems} />
        </div>

        <div id="latest-notes" className="container mt-12 max-w-[1000px] scroll-mt-24">
          <SectionTitle title="Latest from Notes" />
          <PreviewGrid items={notes} />
        </div>
      </section>
    </main>
  );
}