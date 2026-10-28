import { ProjectGrid } from "@/components/project-grid";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen w-full min-w-0 px-4 pt-6 pb-24 text-black dark:text-slate-100 sm:px-6 lg:px-10 xl:px-12">
      <div className="mx-auto w-full max-w-none">
        {/* Heading */}
        <header className="mb-10 text-center animate-fade-up">
          <h1 className="text-4xl font-['Archivo',sans-serif] tracking-tight sm:text-5xl">
            Case Files
          </h1>
        </header>

        {/* Project Grid */}
        <ProjectGrid showFilters={true} columns={2} />
      </div>
    </main>
  );
}