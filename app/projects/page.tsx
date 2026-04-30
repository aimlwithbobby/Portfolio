import { ProjectGrid } from "@/components/project-grid";

export default function ProjectsPage() {
  return (
    <main className="px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
      <div className="container max-w-5xl">
        <div className="mb-8 flex flex-col items-center">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-800 dark:text-white sm:text-3xl">
            Projects
          </h1>
          <div className="mt-3 h-[2px] w-16 rounded-full bg-[#045b96]" />
          <p className="mt-4 max-w-2xl text-center text-sm leading-7 text-muted-foreground sm:text-base">
            A collection of ML systems, AI tools, and full-stack apps I've built and shipped.
          </p>
        </div>

        <ProjectGrid showFilters={true} columns={2} />
      </div>
    </main>
  );
}