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
            <article
              key={project.slug}
              className="group relative grid grid-cols-1 overflow-hidden border border-[#e7e0d5] bg-[#fffdf8] shadow-[0_8px_28px_rgba(50,40,25,0.06)] transition-all duration-300 before:absolute before:left-0 before:top-0 before:z-10 before:h-1 before:w-full before:bg-[#045B96] hover:-translate-y-1 hover:border-[#045B96]/40 hover:shadow-[0_18px_40px_rgba(30,70,100,0.12)] dark:border-white/10 dark:bg-neutral-950 md:min-h-[360px] md:grid-cols-[minmax(0,1fr)_38%]"
            >
              <div className="flex min-w-0 flex-col p-4 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="pt-1 font-['Archivo',sans-serif] text-sm tabular-nums text-black/45 dark:text-white/45">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <h3 className="font-['Archivo',sans-serif] text-xl font-semibold tracking-tight text-black transition-colors group-hover:text-[#045B96] dark:text-white sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 max-w-2xl font-['Archivo',sans-serif] text-sm leading-6 text-black/70 dark:text-white/70 sm:text-base">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 pl-8">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-['Archivo',sans-serif] text-xs text-black/55 dark:text-white/55 sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}

                  {project.stack.length > 4 && (
                    <span className="font-['Archivo',sans-serif] text-xs text-black/40 dark:text-white/40 sm:text-sm">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-6 pl-0 sm:gap-3 sm:pl-8">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(projectDetails)}
                    className="inline-flex items-center gap-1.5 bg-[#045B96] px-3 py-2.5 font-['Archivo',sans-serif] text-xs sm:px-4 sm:text-sm font-medium text-white transition-colors hover:bg-[#034775]"
                  >
                    View case file
                    <ArrowUpRight size={16} />
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 border border-black/15 px-3 py-2.5 font-['Archivo',sans-serif] text-xs sm:px-4 sm:text-sm font-medium text-black transition-colors hover:border-[#045B96] hover:text-[#045B96] dark:border-white/20 dark:text-white dark:hover:border-[#045B96] dark:hover:text-[#045B96]"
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
                      className="inline-flex items-center gap-1.5 border border-black/15 px-3 py-2.5 font-['Archivo',sans-serif] text-xs sm:px-4 sm:text-sm font-medium text-black transition-colors hover:border-[#045B96] hover:text-[#045B96] dark:border-white/20 dark:text-white dark:hover:border-[#045B96] dark:hover:text-[#045B96]"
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
                className="relative aspect-[16/9] w-full overflow-hidden border-t border-[#e7e0d5] bg-[#f1eee8] text-left dark:border-white/10 dark:bg-white/5 md:aspect-auto md:min-h-full md:border-l md:border-t-0"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} thumbnail`}
                  fill
                  sizes="(min-width: 640px) 38vw, 35vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" />
              </button>
            </article>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="border border-black/10 bg-white py-12 text-center font-['Archivo',sans-serif] text-base text-black/60 dark:border-white/10 dark:bg-neutral-950 dark:text-white/60">
          No projects found in this category.
        </div>
      )}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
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
              aria-labelledby="project-modal-title"
              className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#e7e0d5] bg-[#fffdf8] text-black shadow-2xl before:absolute before:left-0 before:top-0 before:h-1 before:w-full before:bg-[#045B96] dark:border-white/10 dark:bg-neutral-950 dark:text-white"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case file"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-black/60 text-white transition-colors hover:bg-[#045B96] sm:right-4 sm:top-4"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-[minmax(0,1fr)_40%]">
                <div className="flex min-w-0 flex-col p-6 sm:p-9">
                  <span className="font-['Archivo',sans-serif] text-xs font-medium uppercase tracking-[0.18em] text-[#045B96]">
                    Project case file
                  </span>

                  <h2
                    id="project-modal-title"
                    className="mt-3 pr-10 font-['Archivo',sans-serif] text-2xl font-semibold leading-tight tracking-tight sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h2>

                  <p className="mt-4 whitespace-pre-line font-['Archivo',sans-serif] text-sm leading-7 text-black/70 dark:text-white/70 sm:text-base">
                    {selectedProject.longDescription ||
                      selectedProject.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-black/10 bg-black/[0.03] px-3 py-1.5 font-['Archivo',sans-serif] text-xs text-black/65 dark:border-white/15 dark:bg-white/[0.04] dark:text-white/65"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-[#045B96] px-3 py-2.5 font-['Archivo',sans-serif] text-xs sm:px-4 sm:text-sm font-medium text-white transition-colors hover:bg-[#034775]"
                      >
                        View on GitHub
                        <ExternalLink size={15} />
                      </a>
                    )}

                    {(selectedProject.live ||
                      selectedProject.demo ||
                      selectedProject.liveUrl ||
                      selectedProject.demoUrl) && (
                      <a
                        href={
                          selectedProject.live ??
                          selectedProject.demo ??
                          selectedProject.liveUrl ??
                          selectedProject.demoUrl
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-black/15 px-3 py-2.5 font-['Archivo',sans-serif] text-xs sm:px-4 sm:text-sm font-medium transition-colors hover:border-[#045B96] hover:text-[#045B96] dark:border-white/20"
                      >
                        View live
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="relative min-h-[240px] overflow-hidden border-t border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04] md:min-h-full md:border-l md:border-t-0">
                  <Image
                    src={selectedProject.image}
                    alt={`${selectedProject.title} preview`}
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {selectedProject.details &&
                selectedProject.details.length > 0 && (
                  <div className="border-t border-black/10 px-6 py-7 dark:border-white/10 sm:px-9">
                    <span className="font-['Archivo',sans-serif] text-xs font-medium uppercase tracking-[0.18em] text-[#045B96]">
                      Case study
                    </span>

                    <div className="mt-5 grid gap-7 sm:grid-cols-2">
                      {selectedProject.details.map((section, index) => (
                        <section
                          key={`${section.heading}-${index}`}
                          className="border-t border-black/10 pt-4 dark:border-white/10"
                        >
                          <h3 className="font-['Archivo',sans-serif] text-lg font-semibold">
                            {section.heading}
                          </h3>

                          {section.body && (
                            <p className="mt-2 whitespace-pre-line font-['Archivo',sans-serif] text-sm leading-6 text-black/70 dark:text-white/70">
                              {section.body}
                            </p>
                          )}

                          {section.bullets &&
                            section.bullets.length > 0 && (
                              <ul className="mt-3 space-y-2 pl-5 font-['Archivo',sans-serif] text-sm leading-6 text-black/70 marker:text-[#045B96] dark:text-white/70">
                                {section.bullets.map((bullet) => (
                                  <li key={bullet} className="list-disc">
                                    {bullet}
                                  </li>
                                ))}
                              </ul>
                            )}
                        </section>
                      ))}
                    </div>
                  </div>
                )}

              {selectedProject.screenshots &&
                selectedProject.screenshots.length > 0 && (
                  <div className="border-t border-black/10 px-6 py-7 dark:border-white/10 sm:px-9">
                    <span className="font-['Archivo',sans-serif] text-xs font-medium uppercase tracking-[0.18em] text-[#045B96]">
                      Gallery
                    </span>

                    <h3 className="mt-2 font-['Archivo',sans-serif] text-xl font-semibold">
                      Project screenshots
                    </h3>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {selectedProject.screenshots.map((src, index) => (
                        <div
                          key={`${src}-${index}`}
                          className="relative aspect-video overflow-hidden border border-black/10 dark:border-white/10"
                        >
                          <Image
                            src={src}
                            alt={`${selectedProject.title} screenshot ${index + 1}`}
                            fill
                            sizes="(min-width: 640px) 45vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}