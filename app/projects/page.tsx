import { ProjectGrid } from "@/components/project-grid";

export default function ProjectsPage() {
  return (
     <main className="min-h-screen px-4 pt-6 pb-24 text-black dark:text-slate-100">
      <div className="mx-auto max-w-[1000px]">
        {/* Heading */}
        <header className="mb-10 text-center animate-fade-up">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Projects
          </h1>

          <p className="mx-auto mt-2 max-w-[760px] text-sm leading-6 text-black dark:text-slate-300">
            This page showcases the projects I build as 
            I explore ideas and solve real problems. Each project reflects how I approach challenges, break them down, and turn them into practical, working solutions. My focus is on building things that are simple, 
            useful, meaningful, and built with clarity, purpose, and thoughtful execution.</p>
        </header>
        <ProjectGrid showFilters={true} columns={2} />
      </div>
    </main>
  );
}