
"use client";

import { useMemo, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

type ProjectGridProps = {
  limit?: number;
  columns?: 2 | 3;
  showFilters?: boolean;
};

const categories = ["All", "AI", "ML", "Data Science", "ML OPS", "Stars"];

const ACCENT = "#4188F6";
const PREVIEW_WIDTH = 560;
const PREVIEW_HEIGHT = 350;
const EDGE = 20;
const RIGHT_RESERVED = 220;

export function ProjectGrid({
  limit,
  columns: _columns = 2,
  showFilters = false,
}: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [mobileOpenSlug, setMobileOpenSlug] = useState<string | null>(null);
  const [previewPosition, setPreviewPosition] = useState({
    x: 24,
    y: 100,
  });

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

    return typeof limit === "number"
      ? result.slice(0, limit)
      : result;
  }, [activeFilter, limit]);

  const hoveredProject = filteredProjects.find(
    (project) => project.slug === hoveredSlug
  );

  function hidePreview() {
    setHoveredSlug(null);
  }

  function handleRowMove(
    event: MouseEvent<HTMLDivElement>,
    slug: string
  ) {
    const { clientX, clientY } = event;

    // Hide the thumbnail only in the far-right area.
    if (clientX >= window.innerWidth - RIGHT_RESERVED) {
      hidePreview();
      return;
    }

    // Centre the thumbnail around the pointer.
    // Clamp it to the viewport boundaries.
    const maxLeft = Math.max(
      EDGE,
      window.innerWidth - PREVIEW_WIDTH - EDGE
    );

    const left = Math.max(
      EDGE,
      Math.min(clientX - PREVIEW_WIDTH / 2, maxLeft)
    );

    const top = Math.max(
      EDGE,
      Math.min(
        clientY - PREVIEW_HEIGHT / 2,
        window.innerHeight - PREVIEW_HEIGHT - EDGE
      )
    );

    setPreviewPosition({ x: left, y: top });
    setHoveredSlug(slug);
  }

  return (
    <section className="relative w-full">
      {/* Category filters */}
      {showFilters && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const selected = activeFilter === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveFilter(category);
                  setHoveredSlug(null);
                  setMobileOpenSlug(null);
                }}
                style={
                  selected
                    ? {
                        backgroundColor: ACCENT,
                        borderColor: ACCENT,
                      }
                    : undefined
                }
                className={`rounded-full border px-4 py-2 font-sans text-sm transition-colors ${
                  selected
                    ? "text-white"
                    : "border-black/15 bg-transparent text-black hover:border-[#4188F6] hover:text-[#4188F6] dark:border-white/20 dark:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Project rows */}
      <div
        className="divide-y divide-black/15 dark:divide-white/15"
        onMouseLeave={hidePreview}
      >
        {filteredProjects.map((project, index) => {
          const isMobileOpen = mobileOpenSlug === project.slug;

          return (
            <div
              key={project.slug}
              onMouseMove={(event) =>
                handleRowMove(event, project.slug)
              }
              className="group relative"
            >
              <div className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-x-3 py-6 sm:grid-cols-[42px_minmax(0,1fr)_minmax(130px,auto)_auto] sm:gap-x-5 sm:py-7">
                {/* Project index */}
                <span className="self-start pt-1.5 font-sans text-sm tabular-nums text-black/50 dark:text-white/50">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Title and description */}
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileOpenSlug(
                        isMobileOpen ? null : project.slug
                      )
                    }
                    className="text-left sm:pointer-events-none"
                  >
                    <h3 className="font-sans text-xl font-semibold tracking-tight text-black transition-colors group-hover:text-[#4188F6] dark:text-white dark:group-hover:text-[#4188F6] sm:text-2xl">
                      {project.title}
                    </h3>
                  </button>

                  <p className="mt-1.5 line-clamp-2 max-w-2xl font-sans text-sm leading-6 text-black/75 dark:text-white/70 sm:text-base">
                    {project.description}
                  </p>

                  {/* Mobile thumbnail */}
                  {isMobileOpen && (
                    <div className="mt-4 sm:hidden">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group/mobile relative block overflow-hidden rounded-xl border border-[#4188F6]/35 bg-white shadow-lg dark:bg-slate-950"
                      >
                        <div className="relative aspect-[16/10] w-full">
                          <Image
                            src={project.image}
                            alt={`${project.title} preview`}
                            fill
                            sizes="100vw"
                            className="object-cover"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-blue-950/10" />

                          <div className="absolute inset-x-0 bottom-0 p-5">
                            <p className="font-sans text-xs uppercase tracking-[0.18em] text-[#4188F6]">
                              Featured project
                            </p>

                            <p className="mt-2 font-sans text-xl font-semibold text-white">
                              {project.title}
                            </p>

                            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#4188F6] px-4 py-2.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-blue-600">
                              View case file
                              <ArrowUpRight size={16} />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Technologies — plain text, no pills */}
                <div className="hidden min-w-0 flex-wrap justify-end gap-x-3 gap-y-1 sm:flex">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="font-sans text-sm text-black/70 dark:text-white/70"
                    >
                      {tech}
                    </span>
                  ))}

                  {project.stack.length > 3 && (
                    <span className="font-sans text-sm text-black/45 dark:text-white/45">
                      +{project.stack.length - 3}
                    </span>
                  )}
                </div>

                {/* Right-side View case file button */}
                <Link
                  href={`/projects/${project.slug}`}
                  onMouseEnter={hidePreview}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#4188F6]/40 px-3 py-2.5 font-sans text-xs text-black transition-colors hover:border-[#4188F6] hover:bg-[#4188F6] hover:text-white dark:text-white sm:px-4 sm:text-sm"
                >
                  <span className="hidden sm:inline">
                    View case file
                  </span>
                  <span className="sm:hidden">View</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>

              {/* Mobile technologies */}
              <div className="flex flex-wrap gap-x-3 gap-y-1 pb-5 sm:hidden">
                {project.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="font-sans text-sm text-black/70 dark:text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {filteredProjects.length === 0 && (
        <div className="py-12 text-center font-sans text-base text-black/60 dark:text-white/60">
          No projects found in this category.
        </div>
      )}

      {/* Desktop floating thumbnail */}
      {hoveredProject && (
        <div
          className="pointer-events-none fixed z-50 hidden overflow-hidden rounded-xl border border-[#4188F6]/40 bg-white shadow-[0_16px_50px_rgba(0,0,0,0.18)] sm:block dark:bg-slate-950"
          style={{
            left: previewPosition.x,
            top: previewPosition.y,
            width: PREVIEW_WIDTH,
          }}
          aria-hidden="true"
        >
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={hoveredProject.image}
              alt=""
              fill
              sizes="560px"
              className="object-cover"
            />

            {/* Dark overlay for readable text */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-blue-950/10" />

            {/* Thumbnail information */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="font-sans text-xs uppercase tracking-[0.18em] text-[#4188F6]">
                Featured project
              </p>

              <p className="mt-2 font-sans text-2xl font-semibold tracking-tight text-white">
                {hoveredProject.title}
              </p>

              <p className="mt-2 line-clamp-2 max-w-lg font-sans text-sm leading-6 text-white/85">
                {hoveredProject.description}
              </p>

              <div className="mt-4 h-px w-full bg-white/20">
                <div className="h-px w-1/4 bg-[#4188F6]" />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
