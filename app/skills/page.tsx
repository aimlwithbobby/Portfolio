import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const toolGroups = [
  {
    title: "Programming & data",
    description: "Working with data, analysis, and application logic.",
    tools: ["Python", "SQL", "NumPy", "Pandas", "JavaScript", "TypeScript"],
  },
  {
    title: "Machine learning",
    description: "Training, evaluating, and improving predictive models.",
    tools: ["Scikit-learn", "PyTorch", "TensorFlow", "Feature engineering"],
  },
  {
    title: "LLMs & retrieval",
    description: "Building grounded, useful applications around language models.",
    tools: ["RAG", "Ollama", "ChromaDB", "BM25", "Embeddings"],
  },
  {
    title: "Computer vision",
    description: "Turning image and video data into practical model outputs.",
    tools: ["OpenCV", "YOLOv8", "Object detection", "OCR", "Image processing"],
  },
  {
    title: "Apps & deployment",
    description: "Connecting models to interfaces, APIs, and real workflows.",
    tools: ["Flask", "FastAPI", "React", "Next.js", "Gradio", "Streamlit", "Git"],
  },
];

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-[#090b0f] px-5 pb-24 pt-16 text-neutral-100 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/about#tools"
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-neutral-400 transition-colors hover:border-[#E6DADC] hover:bg-[#E6DADC] hover:text-black hover:ring-1 hover:ring-[#E6DADC]/60 hover:shadow-[0_0_24px_rgba(230,218,220,0.3)]"
        >
          <ArrowLeft size={14} />
          Back to about
        </Link>

        <header className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
            Toolkit / 03
          </p>
          <h1 className="mt-4 text-4xl font-medium tracking-[-0.04em] sm:text-6xl">
            Tools I use.
          </h1>
          <p className="mt-5 text-base leading-7 text-neutral-400">
            A growing set of tools for exploring data, building AI systems, and
            turning experiments into useful applications.
          </p>
        </header>

        <section
          aria-label="Tools and technologies"
          className="mt-10 divide-y divide-white/[0.1] border-y border-white/[0.1]"
        >
          {toolGroups.map((group, index) => {
            return (
              <article
                key={group.title}
                className="group relative grid gap-3 rounded-xl border border-transparent px-4 py-5 transition-all duration-300 hover:border-[#E6DADC] hover:bg-[#E6DADC] hover:ring-1 hover:ring-[#E6DADC]/60 hover:shadow-[0_0_24px_rgba(230,218,220,0.3)] focus-within:border-[#E6DADC] focus-within:bg-[#E6DADC] focus-within:ring-1 focus-within:ring-[#E6DADC]/60 focus-within:shadow-[0_0_24px_rgba(230,218,220,0.3)] sm:grid-cols-[minmax(15rem,0.9fr)_1.1fr] sm:items-center sm:px-6 sm:py-6"
              >
                <div className="flex items-start gap-4">
                  <span className="pt-0.5 font-mono text-[11px] text-neutral-500 transition-colors group-hover:text-black/60 group-focus-within:text-black/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-base font-medium text-neutral-100 transition-colors group-hover:text-orange-700 group-focus-within:text-orange-700">
                      {group.title}
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-neutral-500 transition-colors group-hover:text-black group-focus-within:text-black">
                      {group.description}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-x-2 gap-y-1 pl-8 sm:pl-0">
                  {group.tools.map((tool) => (
                    <li
                      key={tool}
                      className="text-sm text-neutral-400 transition-colors group-hover:text-black group-focus-within:text-black"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        <Link
          href="/projects"
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-neutral-300 transition-all hover:border-[#E6DADC] hover:bg-[#E6DADC] hover:text-black hover:ring-1 hover:ring-[#E6DADC]/60 hover:shadow-[0_0_24px_rgba(230,218,220,0.3)]"
        >
          See the tools in action
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </main>
  );
}
