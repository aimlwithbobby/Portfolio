import { ProjectGrid } from "@/components/project-grid";

export default function ProjectsPage() {
  return (
     <main className="min-h-screen px-4 pt-6 pb-24 text-black dark:text-slate-100">
      <div className="mx-auto max-w-[1000px]">
        {/* Heading */}
        <header className="mb-10 text-center animate-fade-up">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            PROJECTS
          </h1>
        </header>
        <ProjectGrid showFilters={true} columns={2} />
      </div>
    </main>
  );
}