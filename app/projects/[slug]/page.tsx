"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";

type PageProps = {
  params: {
    slug: string;
  };
};

const ACCENT = "#045B96";

export default function ProjectDetailPage({ params }: PageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    return (
      <main className="min-h-screen px-4 py-20 text-center text-black dark:text-white">
        <h1 className="font-['Archivo',sans-serif] text-2xl font-semibold">
          Project not found
        </h1>

        <Link
          href="/projects"
          className="mt-5 inline-flex items-center gap-2 font-['Archivo',sans-serif] text-sm font-medium text-[#045B96] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-4 pb-24 pt-8 text-black dark:text-white sm:px-6">
      <div className="mx-auto max-w-[1100px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-['Archivo',sans-serif] text-sm font-medium text-black/60 transition-colors hover:text-[#045B96] dark:text-white/60 dark:hover:text-[#045B96]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="mt-7 grid min-h-[440px] overflow-hidden border border-black/10 bg-white dark:border-white/10 dark:bg-neutral-950 md:grid-cols-[minmax(0,1fr)_42%]"
        >
          <div className="flex min-w-0 flex-col p-6 sm:p-9 lg:p-12">
            <span className="font-['Archivo',sans-serif] text-xs font-medium uppercase tracking-[0.18em] text-[#045B96]">
              Project
            </span>

            <h1 className="mt-4 font-['Archivo',sans-serif] text-3xl font-semibold leading-tight tracking-tight text-black dark:text-white sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl font-['Archivo',sans-serif] text-base leading-7 text-black/70 dark:text-white/70">
              {project.longDescription || project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="border border-black/10 bg-black/[0.03] px-3 py-1.5 font-['Archivo',sans-serif] text-xs font-medium text-black/65 dark:border-white/15 dark:bg-white/[0.04] dark:text-white/65"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#045B96] px-5 py-3 font-['Archivo',sans-serif] text-sm font-medium text-white transition-colors hover:bg-[#034775]"
                >
                  View on GitHub
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-black/15 px-5 py-3 font-['Archivo',sans-serif] text-sm font-medium text-black transition-colors hover:border-[#045B96] hover:text-[#045B96] dark:border-white/20 dark:text-white dark:hover:border-[#045B96] dark:hover:text-[#045B96]"
                >
                  View live
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          <div className="relative min-h-[260px] overflow-hidden border-t border-black/10 bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.04] md:min-h-full md:border-l md:border-t-0">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              priority
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </div>
        </motion.section>

        {project.details && project.details.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-12 grid gap-6 md:grid-cols-[220px_minmax(0,1fr)]"
          >
            <div>
              <span className="font-['Archivo',sans-serif] text-xs font-medium uppercase tracking-[0.18em] text-[#045B96]">
                Case study
              </span>
              <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold tracking-tight">
                Project details
              </h2>
            </div>

            <div className="space-y-8">
              {project.details.map((section, index) => (
                <section
                  key={`${section.heading}-${index}`}
                  className="border-t border-black/10 pt-5 dark:border-white/10"
                >
                  <h3 className="font-['Archivo',sans-serif] text-xl font-semibold tracking-tight">
                    {section.heading}
                  </h3>

                  {section.body && (
                    <p className="mt-3 whitespace-pre-line font-['Archivo',sans-serif] text-sm leading-7 text-black/70 dark:text-white/70 sm:text-base">
                      {section.body}
                    </p>
                  )}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 pl-5 font-['Archivo',sans-serif] text-sm leading-6 text-black/70 marker:text-[#045B96] dark:text-white/70 sm:text-base">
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
          </motion.div>
        )}

        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mt-14">
            <div className="mb-6">
              <span className="font-['Archivo',sans-serif] text-xs font-medium uppercase tracking-[0.18em] text-[#045B96]">
                Gallery
              </span>
              <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold tracking-tight text-black dark:text-white sm:text-3xl">
                Project screenshots
              </h2>
              <p className="mt-2 max-w-xl font-['Archivo',sans-serif] text-sm leading-6 text-black/60 dark:text-white/60">
                A closer look at the project interface.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.screenshots.map((src, index) => (
                <motion.div
                  key={`${src}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.08 * index }}
                  className="overflow-hidden border border-black/10 bg-white p-2 dark:border-white/10 dark:bg-neutral-950"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screenshot ${index + 1}`}
                    width={1200}
                    height={750}
                    className="h-auto max-h-[520px] w-full object-cover"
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