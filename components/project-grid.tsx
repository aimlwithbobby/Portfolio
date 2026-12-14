"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FileText,
  X,
} from "lucide-react";
import { projects } from "@/lib/data";

type ProjectGridProps = {
  limit?: number;
  columns?: 2 | 3;
  showFilters?: boolean;
};

type ProjectDetails = {
  heading: string;
  body?: string;
  bullets?: string[];
};

type ProjectWithOptionalDetails = (typeof projects)[number] & {
  longDescription?: string;
  details?: ProjectDetails[];
  screenshots?: string[];
  live?: string;
  demo?: string;
  liveUrl?: string;
  demoUrl?: string;
};

const categories = ["All", "AI", "ML", "Data Science", "ML OPS", "Stars"];
const ACCENT = "#045B96";

export function ProjectGrid({
  limit,
  columns: _columns = 2,
  showFilters = false,
}: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] =
    useState<ProjectWithOptionalDetails | null>(null);

  const filteredProjects = useMemo(() => {
    let result = [...projects];

    if (activeFilter === "Stars") {
      result = result
        .filter((project) => (project.stars ?? 0) > 0)
        .sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0));
    } else if (activeFilter !== "All") {
      result = result.filter((project) =>
        project.category.some(
          (category) =>
            category.toLowerCase() === activeFilter.toLowerCase()
        )
      );
    }

    return typeof limit === "number" ? result.slice(0, limit) : result;
  }, [activeFilter, limit]);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section className="relative w-full">
      {showFilters && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const selected = activeFilter === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                style={
                  selected
                    ? { backgroundColor: ACCENT, borderColor: ACCENT }
                    : undefined
                }
                className={`border px-4 py-2 font-['Archivo',sans-serif] text-sm transition-colors ${
                  selected
                    ? "text-white"
                    : "border-black/15 bg-white text-black hover:border-[#045B96] hover:text-[#045B96] dark:border-white/20 dark:bg-neutral-950 dark:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-5">
        {filteredProjects.map((project, index) => {
          const projectDetails = project as ProjectWithOptionalDetails;
          const liveUrl =
            projectDetails.live ??
            projectDetails.demo ??
            projectDetails.liveUrl ??
            projectDetails.demoUrl;

          const isGitHub = project.github?.includes("github.com") ?? false;

          return (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.28), ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
              className="group relative grid grid-cols-1 overflow-hidden border border-black/15 bg-[#fffefa] shadow-[0_10px_30px_rgba(16,19,24,0.09)] transition-[border-color,box-shadow] duration-300 before:absolute before:left-0 before:top-0 before:z-10 before:h-1 before:w-full before:bg-[#ff642d] hover:border-[#ff642d]/70 hover:shadow-[0_20px_42px_rgba(16,19,24,0.14)] dark:border-white/10 dark:bg-neutral-950 md:min-h-[360px] md:grid-cols-[minmax(0,1fr)_38%]"
            >
              <div className="flex min-w-0 flex-col p-4 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="pt-1 font-['Archivo',sans-serif] text-sm tabular-nums text-black dark:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-['Archivo',sans-serif] text-xl font-semibold tracking-tight text-black transition-colors group-hover:text-black dark:text-white dark:group-hover:text-white sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 max-w-2xl whitespace-pre-line break-words font-['Archivo',sans-serif] text-sm leading-6 text-black dark:text-white sm:text-base">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 pl-8">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex max-w-full items-center border border-black/15 bg-white px-2.5 py-1 font-['Archivo',sans-serif] text-xs leading-5 text-black dark:border-white/20 dark:bg-neutral-900 dark:text-white sm:px-3 sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-6 pl-0 sm:gap-3 sm:pl-8">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(projectDetails)}
                    className="inline-flex items-center gap-2 border border-black/20 bg-white px-3 py-2.5 font-['Archivo',sans-serif] text-xs font-medium text-slate-900 transition-colors hover:border-[#045B96] hover:bg-[#fff4ed] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045B96] dark:border-white/20 dark:bg-neutral-950 dark:text-white dark:hover:bg-white/[0.06] sm:px-4 sm:text-sm"
                  >
                    View case file
                    <FileText size={16} />
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-black px-3 py-2.5 font-['Archivo',sans-serif] text-xs font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 dark:bg-white dark:text-black dark:hover:bg-neutral-200 sm:px-4 sm:text-sm"
                    >
                      {isGitHub ? "View on GitHub" : "View source"}
                      <ExternalLink size={15} />
                    </a>
                  )}

                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#045B96] px-3 py-2.5 font-['Archivo',sans-serif] text-xs font-medium text-white transition-colors hover:bg-[#034775] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045B96] focus-visible:ring-offset-2 sm:px-4 sm:text-sm"
                    >
                      View live
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(projectDetails)}
                aria-label={`Open ${project.title} case file`}
                className="relative my-auto aspect-[16/9] w-full self-center overflow-hidden bg-transparent text-left md:aspect-video md:min-h-0"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} thumbnail`}
                  fill
                  sizes="(min-width: 640px) 38vw, 35vw"
                  className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" />              </button>
            </motion.article>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="border border-black/10 bg-white py-12 text-center font-['Archivo',sans-serif] text-base text-black dark:border-white/10 dark:bg-neutral-950 dark:text-white">
          No projects found in this category.
        </div>
      )}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-2 backdrop-blur-sm sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedProject(null);
              }
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} case file`}
              className="relative h-[94vh] w-full max-w-6xl overflow-hidden border border-[#e7e0d5] bg-[#fffdf8] shadow-2xl dark:border-white/10 dark:bg-neutral-950"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="absolute inset-x-0 top-0 z-10 h-1 bg-[#045B96]" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case file"
                className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center border border-black/10 bg-[#fffdf8]/95 text-black transition-colors hover:border-[#045B96] hover:text-[#045B96] dark:border-white/15 dark:bg-neutral-950/95 dark:text-white"
              >
                <X size={20} />
              </button>
              <iframe
                key={selectedProject.slug}
                src={`/projects/${selectedProject.slug}?embed=1`}
                title={`${selectedProject.title} case file`}
                className="h-full w-full border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}