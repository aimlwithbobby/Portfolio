"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Link2, Star } from "lucide-react";
import { projects } from "@/lib/data";

type ProjectGridProps = {
  limit?: number;
  columns?: 2 | 3;
  showFilters?: boolean;
};

const categories = ["All", "AI", "ML", "Data Science", "ML OPS", "Stars"];
const ACCENT = "#60a5fa";

export function ProjectGrid({
  limit,
  columns = 2,
  showFilters = false,
}: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredProject, setHoveredProject] =
    useState<(typeof projects)[number] | null>(null);
  const [previewPosition, setPreviewPosition] = useState({ x: 0, y: 0 });
  const projectGridRef = useRef<HTMLElement | null>(null);

  const showProjectPreview = (
    project: (typeof projects)[number],
    card: HTMLElement,
    cursorX?: number,
    cursorY?: number
  ) => {
    const cardBounds = card.getBoundingClientRect();
    const previewWidth = Math.min(420, window.innerWidth - 32);
    const previewHeight = previewWidth * (9 / 16) + 56;
    const fallbackX = cardBounds.left + cardBounds.width / 2 - previewWidth / 2;
    const fallbackY = cardBounds.top - previewHeight - 12;
    const desiredX = cursorX === undefined ? fallbackX : cursorX + 18;
    const desiredY = cursorY === undefined ? fallbackY : cursorY - previewHeight - 18;

    setPreviewPosition({
      x: Math.min(
        Math.max(16, desiredX),
        Math.max(16, window.innerWidth - previewWidth - 16)
      ),
      y:
        desiredY >= 16
          ? desiredY
          : Math.min(
              window.innerHeight - previewHeight - 16,
              (cursorY ?? cardBounds.bottom) + 18
            ),
    });
    setHoveredProject(project);
  };

  const filteredProjects = useMemo(() => {
    let result = [...projects];

    if (activeFilter === "Stars") {
      result = result
        .filter((project) => (project.stars ?? 0) > 0)
        .sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0));
    } else if (activeFilter !== "All") {
      result = result.filter((project) =>
        project.category.some(
          (category) => category.toLowerCase() === activeFilter.toLowerCase()
        )
      );
    }

    return typeof limit === "number" ? result.slice(0, limit) : result;
  }, [activeFilter, limit]);

  return (
    <section
      ref={projectGridRef}
      className="relative w-full"
      onMouseLeave={() => setHoveredProject(null)}
    >
      {showFilters && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const selected = activeFilter === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveFilter(category);
                  setHoveredProject(null);
                }}
                style={
                  selected
                    ? { backgroundColor: ACCENT, borderColor: ACCENT }
                    : undefined
                }
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  selected
                    ? "text-neutral-950"
                    : "border-white/10 bg-white/[0.025] text-neutral-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/*
        FIX: overflow-x-auto makes overflow-y clip too, so the card's hover
        lift (-translate-y), ring and glow got cut off at the top.
        pt-4/pb-10 gives room for them; -mt-4/-mb-6 cancels the extra space
        so the layout stays the same.
      */}
      <div
        className={`project-scrollbar -mb-6 -mt-4 overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-10 pt-4 ${
          columns === 3
            ? "pl-8 pr-[56px] scroll-pr-[56px] lg:pl-[197px] lg:scroll-pl-[197px]"
            : "pl-12 pr-2"
        }`}
      >
        <div
          className="ml-auto grid w-max gap-4"
          style={
            columns === 3
              ? {
                  gridAutoColumns: "485px",
                  gridAutoFlow: "column",
                  gridTemplateRows: "285px",
                }
              : { gridTemplateColumns: "repeat(2, 485px)" }
          }
        >
          {filteredProjects.map((project) => {
            const isGitHub = project.github?.includes("github.com") ?? false;

            return (
              <article
                key={project.slug}
                onMouseEnter={(event) =>
                  showProjectPreview(
                    project,
                    event.currentTarget,
                    event.clientX,
                    event.clientY
                  )
                }
                onMouseMove={(event) =>
                  showProjectPreview(
                    project,
                    event.currentTarget,
                    event.clientX,
                    event.clientY
                  )
                }
                onFocus={(event) =>
                  showProjectPreview(project, event.currentTarget)
                }
                onBlur={(event) => {
                  const nextTarget = event.relatedTarget;
                  if (
                    !(nextTarget instanceof Node) ||
                    !event.currentTarget.contains(nextTarget)
                  ) {
                    setHoveredProject(null);
                  }
                }}
                className="group snap-start flex h-[285px] w-[485px] shrink-0 flex-col rounded-2xl border border-white/[0.1] bg-[#14161a] p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E6DADC] hover:bg-[#E6DADC] hover:ring-1 hover:ring-[#E6DADC]/60 hover:shadow-[0_0_32px_rgba(230,218,220,0.35)] focus-within:border-[#E6DADC] focus-within:bg-[#E6DADC] focus-within:ring-1 focus-within:ring-[#E6DADC]/60 focus-within:shadow-[0_0_32px_rgba(230,218,220,0.35)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex min-w-0 items-start gap-2 text-neutral-100 transition-colors group-hover:text-orange-700 group-focus-within:text-orange-700"
                  >
                    <Link2
                      size={16}
                      className="mt-1 shrink-0 text-neutral-400 transition-colors group-hover:text-orange-700 group-focus-within:text-orange-700"
                      aria-hidden="true"
                    />
                    <h2 className="line-clamp-3 text-base font-semibold leading-snug tracking-tight sm:text-lg">
                      {project.title}
                    </h2>
                  </Link>

                  {(project.stars ?? 0) > 0 && (
                    <span
                      className="inline-flex shrink-0 items-center gap-1 pt-0.5 text-xs tabular-nums text-amber-300 transition-colors group-hover:text-black group-focus-within:text-black"
                      aria-label={`${project.stars} stars`}
                      title={`${project.stars} stars`}
                    >
                      <Star size={13} fill="currentColor" />
                      {project.stars}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 line-clamp-2 text-xs leading-5 text-neutral-400 transition-colors group-hover:text-black group-focus-within:text-black sm:text-sm">
                  {project.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/[0.1] bg-white/[0.035] px-2 py-0.5 text-[10px] text-neutral-400 transition-colors group-hover:border-black/15 group-hover:bg-black/[0.04] group-hover:text-black group-focus-within:border-black/15 group-focus-within:bg-black/[0.04] group-focus-within:text-black sm:text-[11px]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-x-3 border-t border-white/[0.07] pt-2.5 transition-colors group-hover:border-black/[0.12] group-focus-within:border-black/[0.12]">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] text-neutral-400 transition-colors group-hover:text-black group-focus-within:text-black hover:bg-black/[0.05] hover:text-black"
                    >
                      {isGitHub ? "GitHub" : "Source"}
                      <ExternalLink size={13} />
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-medium text-neutral-300 transition-colors group-hover:text-black group-focus-within:text-black hover:bg-black/[0.05] hover:text-black"
                  >
                    View project
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            key={hoveredProject.slug}
            aria-hidden="true"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="pointer-events-none fixed z-[80]"
            style={{
              left: previewPosition.x,
              top: previewPosition.y,
              width: "min(420px, calc(100vw - 32px))",
            }}
          >
            <div className="pointer-events-none relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d12] shadow-[0_0_28px_rgba(249,115,22,0.12)]">
              <div className="relative aspect-video">
                <Image
                  src={hoveredProject.image}
                  alt=""
                  fill
                  sizes="(min-width: 420px) 420px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <p className="absolute inset-x-3 bottom-3 line-clamp-1 text-xs font-medium text-white">
                  {hoveredProject.title}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {filteredProjects.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-white/[0.025] py-12 text-center text-sm text-neutral-400">
          No projects found in this category.
        </div>
      )}
    </section>
  );
}