import { NotebookPen, ArrowUpRight } from "lucide-react";
import Link from "next/link";

type Note = {
  title: string;
  description: string;
  tag: string;
  slug?: string;
};

const notes: Note[] = [];
export default function NotesPage() {
  return (
    <main className="px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
      <div className="container max-w-7xl">
        <div className="mb-8 flex flex-col items-center">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-800 dark:text-white sm:text-3xl">
            Notes
          </h1>
          <div className="mt-3 h-[2px] w-16 rounded-full bg-[#045b96]" />
          <p className="mt-4 max-w-2xl text-center text-sm leading-7 text-muted-foreground sm:text-base">
            Short reflections, project lessons, and technical thoughts from what I’m building and learning.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <article
              key={note.title}
              className="flex min-h-[220px] flex-col justify-between rounded-[22px] border border-[#D1D5DB] bg-[#E2E4E8] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm dark:border-white/10 dark:bg-white/[0.05]"
            >
              <div>
                <div className="flex items-start gap-2.5">
                  <NotebookPen className="mt-0.5 h-4 w-4 text-blue-500 dark:text-cyan-300" />
                  <h2 className="text-base font-semibold leading-snug tracking-tight text-[#045b96] dark:text-cyan-300">
                    {note.title}
                  </h2>
                </div>

                <p className="mt-3 text-[13.5px] leading-6 text-slate-600 dark:text-slate-300">
                  {note.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="rounded-full border border-sky-300/70 bg-white px-2.5 py-0.5 text-xs text-sky-700 dark:border-cyan-400/25 dark:bg-cyan-400/5 dark:text-cyan-200">
                  {note.tag}
                </span>

                <Link
                  href="#"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 transition hover:text-[#045b96] dark:text-white dark:hover:text-cyan-300"
                >
                  Read note
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}