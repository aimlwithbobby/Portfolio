import { ProjectGrid } from "@/components/project-grid";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#090b0f] px-4 pb-24 pt-16 text-neutral-100 sm:px-4 sm:pt-20">
      <div className="mx-auto max-w-[1100px]">
        <header className="mb-9 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
            Projects / Selected work
          </p>
          <h1 className="mt-4 text-4xl font-medium tracking-[-0.04em] sm:text-6xl">
            Built to be useful.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-neutral-400">
            Selected AI and machine learning projects, from experiments to
            practical systems.
          </p>
        </header>

        <ProjectGrid showFilters={true} columns={2} />
      </div>
    </main>
  );
}