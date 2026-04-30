"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Code2, Gauge, Layers, Rocket } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";

type PageProps = {
  params: {
    slug: string;
  };
};

const metrics = [
  { label: "Technical Depth", value: 92 },
  { label: "System Design", value: 88 },
  { label: "Practical Value", value: 95 },
  { label: "UI / Product Polish", value: 84 },
];

export default function ProjectDetailPage({ params }: PageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    return (
      <main className="px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-[#045b96]">Project not found</h1>
        <Link href="/projects" className="mt-4 inline-flex text-sm text-[#045b96] hover:underline">
          Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main className="px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
      <div className="container max-w-[1180px]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black shadow-[0_6px_18px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </motion.div>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#045b96]">
              Project Detail
            </p>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#045b96] sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
              {project.longDescription || project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-sky-300/70 bg-white px-3 py-1 text-xs font-medium text-sky-700 dark:border-cyan-400/25 dark:bg-cyan-400/5 dark:text-cyan-200"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={project.github || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#045b96]"
              >
                GitHub Repo
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href={project.demo || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black shadow-[0_6px_18px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
              >
                View Demo
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
            className="rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]"
          >
            <h2 className="text-lg font-semibold text-[#045b96]">
              Project Strength
            </h2>

            <div className="mt-5 space-y-4">
              {metrics.map((metric, index) => (
                <div key={metric.label}>
                  <div className="mb-1 flex justify-between text-xs text-slate-600">
                    <span>{metric.label}</span>
                    <span>{metric.value}%</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/70">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.value}%` }}
                      transition={{ duration: 0.8, delay: 0.25 + index * 0.12 }}
                      className="h-full rounded-full bg-[#045b96]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                { icon: Code2, label: "Clean Code" },
                { icon: Layers, label: "Full Pipeline" },
                { icon: Gauge, label: "Optimized Flow" },
                { icon: Rocket, label: "Deploy Ready" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-[12px] border border-white/40 bg-white/60 p-3 text-sm font-medium text-slate-700"
                  >
                    <Icon className="mb-2 h-4 w-4 text-[#045b96]" />
                    {item.label}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-6 rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]"
        >
          <h2 className="text-xl font-semibold text-[#045b96]">Project Overview</h2>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Problem</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Designed to solve a practical real-world challenge using AI, data, or full stack system thinking.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-800">Approach</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Built with a structured pipeline, clear technology stack, and reusable components.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-800">Outcome</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Focused on usability, performance, explainability, and clean presentation for users.
              </p>
            </div>
          </div>
        </motion.section>

        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mt-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="mb-5 flex flex-col items-center"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-slate-800 dark:text-white">
                Screenshots
              </h2>
              <div className="mt-3 h-[2px] w-[220px] rounded-full bg-gradient-to-r from-transparent via-[#045b96] to-transparent sm:w-[420px]" />
            </motion.div>

            <div className="grid gap-4 md:grid-cols-2">
              {project.screenshots.map((src, index) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 + index * 0.12 }}
                  className="overflow-hidden rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-2 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-sm dark:border-white/10 dark:bg-white/[0.06]"
                >
                  <Image
                    src={src}
                    alt={project.title}
                    width={1200}
                    height={800}
                    className="h-auto w-full rounded-[10px] object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}