"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pt-6 pb-6 sm:px-6 sm:pt-8 sm:pb-8 lg:pt-10 lg:pb-10">
      <div className="container max-w-6xl">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="inline-flex"
            >
              <Link
                href="/projects"
               className="group relative inline-flex items-center overflow-hidden rounded-full border border-blue-400 bg-blue-400/10 text-sm text-[#045b96] backdrop-blur-sm transition-all duration-300 hover:border-blue-400 hover:bg-blue-400/20 hover:text-[#045b96]"
              ><span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[45%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-[shine_1.5s_ease-in-out]" />
                <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[45%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/60 to-transparent animate-[shine_2.5s_ease-in-out_infinite]" />

                <span className="px-4 py-2 font-medium">
                  bobbybalyan
                </span>

                <span className="h-5 w-px bg-black/40 group-hover:bg-white/40" />

                <span className="flex items-center gap-1.5 px-2 py-2 font-medium">
                  Featured work
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -40, color: "#142957" }}
              animate={{ opacity: 1, x: 0, color: "currentColor" }}
              transition={{ duration: 0.9, ease: [0.25, 0.8, 0.25, 1] }}
              className="mt-5 text-5xl font-semibold leading-[1.15] sm:text-[3.25rem]"
            >
              Building ML systems that actually ship.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -30, color: "#3b82f6" }}
              animate={{ opacity: 1, x: 0, color: "currentColor" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-1 max-w-2xl text-base/relaxed text-[#475569] outlined-text sm:text-lg/relaxed"
            >
              I&apos;m Bobby — AI/ML engineer, full-stack builder. Models,
              pipelines, APIs, interfaces: I work across the whole thing and I
              care that it actually runs. Currently, working on{" "}
              <span className="font-medium text-[#045b96]">LocalRAG</span>{" "}
              desktop application — a fully offline, open-source AI assistant.
              No cloud, 100% private. Upload PDFs, Word docs, CSVs, financial
              reports — ask anything regarding, get answers in seconds. All on
              your own machine.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 1.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-col items-center gap-5"
          >
            <div className="relative group">
              <div className="absolute -inset-6 -z-10 rounded-3xl bg- white blur-2xl transition group-hover:blur-xl" />
              <div className="h-[280px] w-[280px] overflow-hidden rounded-full border-2 border-white shadow-[0_0_30px_rgba(255,255,255,0.6)]">
                <Image
                  src="/profile.png"
                  alt="profile"
                  width={280}
                  height={280}
                  className="h-full w-full rounded-full object-cover object-top scale-105 translate-y-2 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.9,
                duration: 0.5,
                type: "spring",
                stiffness: 180,
                damping: 5,
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.035, 1] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2.2,
                }}
                className="group relative inline-block"
              >
                <div className="absolute -inset-4 -z-10 rounded-full bg-blue-300/10 blur-xl opacity-30 transition-all duration-500 group-hover:opacity-60" />

                

<Link
  href="/about"
  className="group relative inline-flex h-10 items-center gap-2.5 overflow-hidden rounded-full border border-blue-400 bg-blue-400/10 pl-3 pr-4 text-sm font-medium text-[#045b96] backdrop-blur-sm transition-all duration-300 hover:border-blue-400/60 hover:bg-blue-400/20 group-hover:pr-8"
>
  <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[45%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent animate-[shine_2.5s_ease-in-out_infinite]" />

  <div className="h-7 w-7 shrink-0 overflow-hidden rounded-full ring-1 ring-blue-400/30">
    <Image
      src="/profile.png"
      alt="Bobby profile"
      width={28}
      height={28}
      className="h-full w-full rounded-full object-cover object-[center_0%]"
    />
  </div>

  <span className="relative z-10 text-sm font-medium transition-all duration-300 group-hover:-translate-x-0.5">
    About Bobby
  </span>

  <ArrowRight className="absolute right-3 h-3.5 w-3.5 translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
</Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}