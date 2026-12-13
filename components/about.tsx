"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";

const interests = [
  {
    number: "01",
    title: "AI & Machine Learning",
    description:
      "Exploring how models learn from data, recognize patterns, and solve real-world problems.",
  },
  {
    number: "02",
    title: "Data & Algorithms",
    description:
      "Working with datasets, understanding relationships, and finding logical solutions.",
  },
  {
    number: "03",
    title: "Full-Stack Development",
    description:
      "Turning ideas into functional applications through code, design, and problem-solving.",
  },
  {
    number: "04",
    title: "Beyond the Screen",
    description:
      "Sketching portraits and playing guitar give me a different way to think and create.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="bg-[linear-gradient(115deg,#fffdf8_0%,#fffaf4_52%,#f8e9d9_100%)] px-4 py-14 text-slate-900 dark:bg-[linear-gradient(115deg,#171313_0%,#211a16_55%,#332317_100%)] dark:text-slate-100 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-9 flex items-end justify-between gap-4 border-b border-[#dcd6ca] pb-5 dark:border-white/10 sm:mb-12">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-['Archivo',sans-serif] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#045B96] dark:text-blue-300 sm:text-xs">
              <FileText size={14} />
              About · Profile document
            </p>

            <h2 className="mt-3 font-['Archivo',sans-serif] text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Curiosity led me here.
            </h2>

            <p className="mt-4 max-w-2xl font-['Archivo',sans-serif] text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base sm:leading-8">
              I&apos;m a final-year Computer Science engineering student
              specializing in AI and Machine Learning, interested in the
              connection between mathematical ideas and practical technology.
            </p>
          </div>

          <span className="hidden h-10 w-10 shrink-0 items-center justify-center border border-[#045B96]/20 bg-[#045B96]/[0.04] font-mono text-xs text-[#045B96] dark:border-blue-300/20 dark:text-blue-300 sm:inline-flex">
            01
          </span>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(260px,0.72fr)_minmax(0,1.28fr)] lg:gap-12">
          <div className="mx-auto w-full max-w-[420px] lg:mx-0">
            <div className="border border-[#e7e0d5] bg-[#fffdf8] p-3 shadow-[0_12px_36px_rgba(50,40,25,0.08)] dark:border-white/10 dark:bg-neutral-950 sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#e7e0d5] pb-3 dark:border-white/10">
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#045B96] dark:text-blue-300">
                  Profile photo
                </span>
                <span className="font-mono text-[9px] text-slate-400">
                  B · 01
                </span>
              </div>

              <div className="relative aspect-[4/4.3] overflow-hidden bg-[#f1eee8] dark:bg-white/[0.04]">
                <Image
                  src="/profile.jpg"
                  alt="Bobby"
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="flex items-center justify-between gap-3 px-1 pt-4">
                <div>
                  <p className="font-['Archivo',sans-serif] text-sm font-semibold text-slate-900 dark:text-white">
                    Bobby
                  </p>
                  <p className="mt-1 font-['Archivo',sans-serif] text-xs text-slate-500 dark:text-slate-400">
                    AI / ML · Software development
                  </p>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#045B96] shadow-[0_0_10px_rgba(4,91,150,0.4)]" />
              </div>
            </div>
          </div>

          <div className="min-w-0 border border-[#e7e0d5] bg-[#fffdf8]/90 p-5 shadow-[0_10px_34px_rgba(50,40,25,0.05)] dark:border-white/10 dark:bg-neutral-950/90 sm:p-7 lg:p-9">
            <div className="mb-5 flex items-center gap-3 border-b border-[#e7e0d5] pb-4 dark:border-white/10">
              <span className="font-mono text-[10px] text-[#045B96] dark:text-blue-300">
                01 / STORY
              </span>
              <span className="h-px flex-1 bg-[#045B96]/15" />
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-400">
                About Bobby
              </span>
            </div>

            <div className="space-y-5 font-['Archivo',sans-serif] text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base sm:leading-8">
              <h3 className="font-['Archivo',sans-serif] text-xl font-semibold leading-snug tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                The moment mathematics started making sense.
              </h3>

              <p>
                I used to think I wasn&apos;t particularly good at mathematics.
                Formulas felt like things to memorize, rather than ideas to
                understand. One day, sitting under a tree, I started connecting
                mathematical concepts to the world around me. Linear algebra
                began to feel different. Vectors and matrices could represent
                information, relationships, and patterns instead of just
                appearing in a textbook.
              </p>

              <p>
                That shift in perspective sparked my interest in Artificial
                Intelligence and Machine Learning. I wanted to understand how
                computers could learn from data and use those patterns to make
                predictions or solve problems.
              </p>

              <p>
                Now, I enjoy exploring machine learning, deep learning, data,
                algorithms, and full-stack development. I like understanding
                how things work, writing code, and building software that turns
                an idea into something useful.
              </p>

              <Link
                href="/about"
                className="group inline-flex items-center gap-2 border-b border-[#045B96] pb-1 font-['Archivo',sans-serif] text-sm font-semibold text-[#045B96] transition-colors hover:text-[#034574] dark:text-blue-300 dark:hover:text-blue-200 sm:text-base"
              >
                More about me
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {interests.map((interest) => (
            <article
              key={interest.number}
              className="border border-[#e7e0d5] bg-[#fffdf8]/90 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#045B96]/35 hover:shadow-[0_12px_28px_rgba(50,40,25,0.08)] dark:border-white/10 dark:bg-neutral-950/90 sm:p-5"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#e7e0d5] pb-3 dark:border-white/10">
                <span className="font-mono text-[10px] text-[#045B96] dark:text-blue-300">
                  {interest.number}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#045B96]/60" />
              </div>

              <h3 className="font-['Archivo',sans-serif] text-sm font-semibold text-slate-900 dark:text-white">
                {interest.title}
              </h3>
              <p className="mt-2 font-['Archivo',sans-serif] text-xs leading-6 text-slate-600 dark:text-slate-400 sm:text-sm">
                {interest.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}