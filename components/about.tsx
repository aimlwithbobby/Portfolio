"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export function About() {
  return (
    <section id="about" className="relative overflow-hidden px-5 py-16 text-[#171717] sm:px-8 sm:py-24 lg:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute right-[-8rem] top-16 h-72 w-72 rounded-full bg-[#f15a2a]/[0.07] blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-black/15 pb-7 sm:mb-16 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-4 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c44720] sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#f15a2a]" />
              About me <span className="text-black/35">/ 01</span>
            </p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              Curiosity led me here.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-black/65 sm:text-base">
            I&apos;m a final-year Computer Science engineering student specializing in AI and Machine Learning, interested in the connection between mathematical ideas and practical technology.
          </p>
        </motion.div>

        <div className="grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[390px] lg:mx-0"
          >
            <div className="relative pr-3 pt-3">
              <div aria-hidden="true" className="absolute right-0 top-0 h-[72%] w-[72%] border-r-2 border-t-2 border-[#f15a2a]" />
              <div className="relative aspect-[4/4.6] overflow-hidden bg-[#eae6df]">
                <Image
                  src="/profile.jpg"
                  alt="Bobby"
                  fill
                  sizes="(max-width: 1024px) 90vw, 390px"
                  className="object-cover transition-transform duration-700 hover:scale-[1.035]"
                  priority
                />
              </div>
              <div className="relative flex items-center justify-between border-b border-black/15 bg-[#fffdf9] py-3">
                <div>
                  <p className="text-sm font-semibold tracking-tight">Bobby</p>
                  <p className="mt-0.5 text-xs text-black/55">AI / ML · Software development</p>
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-black/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f15a2a]" />
                  Profile
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
            <div className="mb-5 flex items-center gap-3 border-b border-black/15 pb-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#c44720]">01 / The story</span>
              <span className="h-px flex-1 bg-black/10" />
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-black/40">Bobby</span>
            </div>
            <div className="space-y-5 text-sm leading-7 text-black/70 sm:text-base sm:leading-8">
              <h3 className="max-w-xl text-2xl font-semibold leading-tight tracking-[-0.04em] text-black sm:text-3xl">
                The moment mathematics started making sense.
              </h3>
              <p>
                I used to think I wasn&apos;t particularly good at mathematics. Formulas felt like things to memorize, rather than ideas to understand. One day, sitting under a tree, I started connecting mathematical concepts to the world around me. Linear algebra began to feel different. Vectors and matrices could represent information, relationships, and patterns instead of just appearing in a textbook.
              </p>
              <p>
                That shift in perspective sparked my interest in Artificial Intelligence and Machine Learning. I wanted to understand how computers could learn from data and use those patterns to make predictions or solve problems.
              </p>
              <p>
                Now, I enjoy exploring machine learning, deep learning, data, algorithms, and full-stack development. I like understanding how things work, writing code, and building software that turns an idea into something useful.
              </p>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f15a2a]"
              >
                More about me
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-0 border-y border-black/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {interests.map((interest, index) => (
            <motion.article
              key={interest.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group border-b border-black/10 px-4 py-5 transition-colors duration-300 hover:bg-[#fffdf9] sm:odd:border-r sm:even:border-r-0 lg:border-b-0 lg:border-r lg:px-5 lg:py-6 lg:last:border-r-0"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#c44720]">{interest.number}</span>
                <ArrowUpRight className="h-4 w-4 text-black/25 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f15a2a]" />
              </div>
              <h3 className="text-sm font-semibold tracking-tight text-black">{interest.title}</h3>
              <p className="mt-2 text-xs leading-6 text-black/60 sm:text-sm">{interest.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
