"use client";

import Image from "next/image";
import Link from "next/link";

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
      className="px-5 py-20 text-slate-900 dark:text-slate-100 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-12 max-w-3xl">
          <p className="fx-label text-sm  font-['Archivo',sans-serif] font-semibold uppercase tracking-[0.22em] text-[#045b96]">
            A little about me
          </p>

          <h2 className="mt-4 text-4xl  font-['Archivo',sans-serif] font-medium tracking-tight sm:text-5xl">
            Curiosity led me here.
          </h2>

          <p className="mt-5 max-w-2xl text-base font-['Archivo',sans-serif] leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
            I&apos;m a final-year Computer Science engineering student
            specializing in AI and Machine Learning, interested in the
            connection between mathematical ideas and practical technology.
          </p>
        </div>

        {/* Story and circular portrait */}
        <div className="grid items-start gap-10 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
          <div className=" mt-14 flex w-full justify-center md:justify-start">
            <div className="relative aspect-square w-full max-w-[340px] overflow-hidden rounded-full border border-black/10 shadow-[0_8px_28px_rgba(15,23,42,0.10)] dark:border-white/10">
              <Image
                src="/profile.jpg"
                alt="Bobby Balyan"
                fill
                sizes="(max-width: 768px) 80vw, 340px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="space-y-6 text-base leading-8 font-['Archivo',sans-serif] text-slate-600 dark:text-slate-300 sm:text-[17px]">
            <h3 className="text-2xl font-medium font-['Archivo',sans-serif] leading-snug tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              The moment mathematics started making sense.
            </h3>

            <p>
              I used to think I wasn&apos;t particularly good at mathematics.
              Formulas felt like things to memorize, rather than ideas to
              understand.
            
              One day, sitting under a tree, I started connecting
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
              className="inline-flex font-['Archivo',sans-serif] items-center gap-2 border-b border-[#045b96] pb-1 text-base font-semibold text-[#045b96] transition-colors hover:text-[#034574]"
            >
              More about me
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}