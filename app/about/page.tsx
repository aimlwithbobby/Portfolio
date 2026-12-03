"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

const resumeUrl =
  "https://drive.google.com/file/d/1Lg46jZ9nSFIbWJE5h0HwLz_D8VUG8pRL/view?usp=sharing";
const email = "bobbybalyanaiml@gmail.com";
const whatsappUrl = "https://wa.me/919256792631";

const toolGroups = [
  {
    title: "Languages & data",
    tools: ["Python", "SQL", "NumPy", "Pandas"],
  },
  {
    title: "Machine learning",
    tools: ["Scikit-learn", "PyTorch", "TensorFlow"],
  },
  {
    title: "LLMs & retrieval",
    tools: ["Ollama", "ChromaDB", "BM25", "RAG"],
  },
  {
    title: "Vision & applications",
    tools: ["OpenCV", "YOLOv8", "Flask", "FastAPI", "Gradio", "Git"],
  },
];

const experience = [
  {
    role: "Data Analytics with AI Intern",
    organization: "IBM SkillsBuild · AICTE / BharatCares",
    period: "Aug – Sep 2026",
  },
  {
    role: "AI/ML Intern",
    organization: "Pantech Prolabs India",
    period: "Jun – Sep 2025",
  },
  {
    role: "AI/ML Trainee",
    organization: "Newus.ai",
    period: "Jul – Aug 2025",
  },
];

const education = {
  degree: "B.Tech, Computer Science and Engineering",
  focus: "Artificial Intelligence and Machine Learning",
  institution: "CT Group of Institutions, Jalandhar",
  period: "2023 – Expected 2027",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#090b0f] text-neutral-100">
      <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(59,130,246,0.12),transparent_48%)]" />

        <div className="relative mx-auto max-w-5xl">
          <SectionLabel>About / 01</SectionLabel>

          <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.25fr_0.75fr] md:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="mb-4 text-sm text-blue-300">Hi, I&apos;m Bobby.</p>
              <h1 className="max-w-3xl text-5xl font-medium leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Curious about AI.
                <span className="block text-neutral-500">
                  Focused on making it useful.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-neutral-400 sm:text-lg sm:leading-8">
                I&apos;m an AI/ML engineer and computer science student who
                enjoys turning ideas into practical machine learning systems,
                local AI tools, and thoughtful software.
              </p>

              <p className="mt-3 flex items-center gap-2 text-sm text-neutral-500">
                <MapPin size={15} />
                Rajasthan, India
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-5 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-white"
                >
                  Resume <ArrowUpRight size={15} />
                </a>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-neutral-300 transition-colors hover:border-white/35 hover:text-white"
                >
                  See my work <ArrowUpRight size={15} />
                </Link>
              </div>

              <a
                href="#story"
                className="mt-12 inline-flex items-center gap-2 rounded-full text-xs text-neutral-500 transition-colors hover:text-neutral-200"
              >
                Scroll to know me
                <ArrowDown size={14} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative mx-auto w-full max-w-[340px]"
            >
              <div className="absolute -inset-4 rounded-full bg-blue-500/10 blur-2xl" />
              <div className="relative aspect-square overflow-hidden rounded-full border border-white/10 bg-neutral-900">
                <Image
                  src="/profile4.png"
                  alt="Bobby Balyan"
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 340px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="story"
        className="scroll-mt-24 border-t border-white/[0.08] px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
          <div>
            <SectionLabel>02 / The story</SectionLabel>
            <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
              From math to machine learning.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-neutral-400 sm:text-base">
            <p>
              My interest in AI began when mathematics started to feel less
              like formulas to memorize and more like a way to describe
              patterns. Linear algebra, data, and code came together in a way
              that made me curious about how machines learn.
            </p>
            <p>
              Since then, I&apos;ve been exploring machine learning, computer
              vision, and retrieval-augmented generation. I enjoy the whole
              process: understanding a problem, experimenting with a solution,
              and building something people can use.
            </p>
          </div>
        </div>
      </section>

      <section
        id="tools"
        className="scroll-mt-24 border-t border-white/[0.08] px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>03 / My toolkit</SectionLabel>
              <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
                Tools I use.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-400 sm:text-base">
                A practical toolkit for working with data, building models, and
                shipping AI-powered applications.
              </p>
            </div>
            <Link
              href="/skills"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-neutral-300 transition-colors hover:border-white/35 hover:text-white"
            >
              Full toolkit <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {toolGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-colors hover:border-white/15 sm:p-6"
              >
                <h3 className="text-sm font-medium text-neutral-200">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs text-neutral-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="scroll-mt-24 border-t border-white/[0.08] px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto max-w-5xl">
          <SectionLabel>04 / The journey</SectionLabel>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
            Experience &amp; education.
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-2 text-blue-300">
                <BriefcaseBusiness size={16} />
                <h3 className="text-sm font-medium text-neutral-200">
                  Experience
                </h3>
              </div>

              <div className="space-y-5">
                {experience.map((item) => (
                  <article
                    key={item.organization}
                    className="border-l border-blue-400/30 pl-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                      {item.period}
                    </p>
                    <h4 className="mt-1 text-sm font-medium text-neutral-200">
                      {item.role}
                    </h4>
                    <p className="mt-1 text-xs text-neutral-500">
                      {item.organization}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-2 text-blue-300">
                <GraduationCap size={17} />
                <h3 className="text-sm font-medium text-neutral-200">
                  Education
                </h3>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                {education.period}
              </p>
              <h4 className="mt-2 text-base font-medium leading-6 text-neutral-200">
                {education.degree}
              </h4>
              <p className="mt-2 text-sm text-blue-300">{education.focus}</p>
              <p className="mt-3 text-sm leading-6 text-neutral-500">
                {education.institution}
                <br />
                I.K. Gujral Punjab Technical University
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] px-5 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <SectionLabel>05 / Say hello</SectionLabel>
            <h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
              Let&apos;s make something useful.
            </h2>
            <p className="mt-2 text-sm text-neutral-400">
              Open to AI/ML opportunities and thoughtful collaborations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-white"
            >
              <Mail size={15} />
              Email
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm text-neutral-300 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
            >
              <MessageCircle size={15} />
              WhatsApp
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
