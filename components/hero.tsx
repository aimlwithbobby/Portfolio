"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const focusAreas = ["Machine learning", "LLMs & RAG", "Computer vision"];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[460px] items-center overflow-hidden px-5 py-12 sm:min-h-[500px] sm:px-8 sm:py-16"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(59,130,246,0.10),transparent_58%)]" />

      <div className="mx-auto w-full max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-neutral-400 uppercase"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
          AI/ML Engineer <span className="text-neutral-600">—</span> India
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="max-w-4xl text-5xl font-medium leading-[1.04] tracking-[-0.055em] text-neutral-100 sm:text-6xl md:text-7xl lg:text-[88px]"
        >
          Building AI that works{" "}
          <span className="text-neutral-500">beyond the demo.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-8 flex flex-col gap-8 sm:mt-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-lg">
            <p className="text-base leading-7 text-neutral-400 sm:text-lg sm:leading-8">
              I&apos;m  — an AI/ML engineer focused on practical
              machine learning, local LLMs, and useful products.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs text-neutral-500">
              {focusAreas.map((area) => (
                <span key={area} className="rounded-full border border-white/10 px-3 py-1.5">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-5 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-white"
            >
              Explore projects
              <ArrowDown size={15} />
            </Link>
            <Link
              href="#contact"
              aria-label="Contact Bobby"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:border-white/40 hover:text-white"
            >
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-8 flex items-center gap-4 border-t border-white/10 pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-600 sm:mt-10"
        >
          <span>Selected work</span>
          <span className="h-px w-12 bg-neutral-700" />
          <span>Machine learning · LLMs · Vision</span>
        </motion.div>
      </div>
    </section>
  );
}
