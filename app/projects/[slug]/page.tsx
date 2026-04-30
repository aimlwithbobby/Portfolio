"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";

type PageProps = {
  params: {
    slug: string;
  };
};

export default function ProjectDetailPage({ params }: PageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    return (
      <main className="px-4 py-20 text-center text-black dark:text-white">
        <h1 className="text-2xl font-semibold">Project not found</h1>

        <Link
          href="/projects"
          className="mt-4 inline-flex text-sm text-neutral-600 hover:text-black dark:text-slate-400 dark:hover:text-white"
        >
          Back to Projects
        </Link>
      </main>
    );
  }

  const isLocalRag =
    project.slug.toLowerCase().includes("rag") ||
    project.title.toLowerCase().includes("rag");

  return (
    <main className="min-h-screen px-4 pt-8 pb-24 text-black dark:text-slate-100 sm:px-6">
      <div className="mx-auto max-w-[850px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition hover:text-black dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-8 text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500 dark:text-slate-400">
            Project Case Study
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {project.title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-neutral-600 dark:text-slate-300">
            {project.longDescription || project.description}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-neutral-200 bg-white/60 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={project.github || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-black"
            >
              GitHub Repo
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href={project.demo || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-5 py-2.5 text-sm font-medium text-black transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.06] dark:text-white"
            >
              View Live
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.header>
        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mt-14">
            <div className="text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-white">
                Screenshots
              </h2>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-neutral-600 dark:text-slate-400">
                A simple visual preview of the project interface.
              </p>
            </div>

            <div className="mx-auto mt-6 grid max-w-[900px] grid-cols-1 gap-4 md:grid-cols-3">
              {project.screenshots.slice(0, 3).map((src, index) => (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12 * index }}
                  className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 p-2 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.06]"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screenshot ${index + 1}`}
                    width={900}
                    height={560}
                    className="h-[180px] w-full rounded-xl object-cover"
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