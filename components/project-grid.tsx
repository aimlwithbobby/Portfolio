"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Link2, Star } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";

const categories = ["All", "AI", "ML", "Data Science", "ML OPS", "Stars"] as const;

type ProjectGridProps = {
  limit?: number;
  columns?: 2 | 3;
  showFilters?: boolean;
};

export function ProjectGrid({
  limit,
  columns = 2,
  showFilters = false,
}: ProjectGridProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");

  const filteredProjects = useMemo(() => {
    let result = [...projects];

    if (activeCategory === "Stars") {
      result = result.filter((project) => typeof project.stars === "number");
      result.sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0));
    } else if (activeCategory !== "All") {
      result = result.filter(
        (project) =>
          Array.isArray(project.category) &&
          project.category.includes(activeCategory)
      );
    }

    if (limit) result = result.slice(0, limit);

    return result;
  }, [activeCategory, limit]);

  return (
    <>
      {showFilters && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-5 border-b border-neutral-200/60 pb-2 dark:border-white/10">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative pb-2 text-sm font-semibold transition ${
                  isActive
                    ? "text-[#0a5ea8] dark:text-slate-100"
                    : "text-neutral-500 hover:text-[#0a5ea8] dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                {category}

                {isActive && (
                  <motion.span
                    layoutId="project-filter-underline"
                    className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#0a5ea8] dark:bg-slate-200"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      <div
        className={`mt-4 grid gap-4 ${
          columns === 3 ? "md:grid-cols-2" : "md:grid-cols-2"
        }`}
      >
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="flex min-h-[260px] w-full flex-col justify-between rounded-[16px] border border-[#14abf1]/50 bg-[#14abf1]/10 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#14abf1] hover:bg-[#14abf1]/15 hover:shadow-[0_8px_30px_rgba(20,171,241,0.18)] dark:border-white/10 dark:bg-white/[0.055] dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.085] dark:hover:shadow-[0_12px_35px_rgba(15,23,42,0.45)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Link2 className="mt-1 h-4 w-4 text-[#0a5ea8] dark:text-slate-400" />

                    <h3 className="text-base font-semibold leading-snug tracking-tight text-[#0a5ea8] dark:text-slate-100">
                      {project.title}
                    </h3>
                  </div>

                  {project.stars !== undefined && (
                    <div className="flex items-center gap-1 rounded-full bg-white/80 px-2 py-0.5 text-xs font-medium text-amber-500 shadow-sm dark:bg-white/[0.08] dark:text-amber-300 dark:shadow-none">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span>{project.stars}</span>
                    </div>
                  )}
                </div>

                <p className="mt-2 text-[13.5px] leading-6 text-neutral-700 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/60 bg-white/70 px-2.5 py-0.5 text-xs text-[#0a5ea8] dark:border-white/10 dark:bg-white/[0.055] dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-5">
                <Link
                  href={project.github || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-600 transition hover:text-[#0a5ea8] dark:text-slate-400 dark:hover:text-slate-100"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href={`/projects/${project.slug}`}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 transition hover:text-[#0a5ea8] dark:text-slate-100 dark:hover:text-white"
                >
                  View project
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.article>
          ))
        ) : (
          <p className="text-sm text-neutral-500 dark:text-slate-400">
            No projects match this filter yet.
          </p>
        )}
      </div>
    </>
  );
}