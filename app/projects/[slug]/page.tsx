import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";

export default function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  const screenshots = project.screenshots?.filter(
    (screenshot) => screenshot !== project.image,
  );

  return (
    <main className="min-h-screen bg-[#090b0f] px-5 pb-24 pt-12 text-neutral-100 sm:px-8 sm:pt-16">
      <article className="mx-auto max-w-5xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] px-4 py-2 text-sm text-neutral-400 transition-colors hover:border-white/20 hover:text-white"
        >
          <ArrowLeft size={15} /> All projects
        </Link>

        <header className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
              Project / {project.category.join(" · ")}
            </p>
            <h1 className="mt-4 text-4xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-400">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 text-xs text-neutral-400"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-white"
                >
                  <ExternalLink size={16} /> Source
                  <ArrowUpRight size={14} />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  Live demo <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/[0.08] bg-neutral-900">
            <Image
              src={project.image}
              alt={`${project.title} project preview`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </header>

        <section className="mt-12 max-w-3xl border-t border-white/[0.08] pt-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
            Overview
          </p>
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-neutral-400 sm:text-base">
            {project.longDescription}
          </p>
        </section>

        {screenshots && screenshots.length > 0 && (
          <section className="mt-14 border-t border-white/[0.08] pt-8">
            <div className="mb-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                Inside the project
              </p>
              <h2 className="mt-2 text-xl font-medium">Screenshots</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {screenshots.map((screenshot, index) => (
                <div
                  key={`${screenshot}-${index}`}
                  className="relative aspect-video overflow-hidden rounded-2xl border border-white/[0.08] bg-neutral-900"
                >
                  <Image
                    src={screenshot}
                    alt={`${project.title} screenshot ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {project.stars !== undefined && (
          <p className="mt-8 text-xs text-neutral-500">
            {project.stars.toLocaleString()} repository stars
          </p>
        )}
      </article>
    </main>
  );
}
