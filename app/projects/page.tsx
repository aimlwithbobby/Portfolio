"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";

type PageProps = {
  params: {
    slug: string;
  };
};

export default function ProjectDetailPage({ params }: PageProps) {
  const project = projects.find((item) => item.slug === params.slug);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!project) {
    return (
      <main className="px-4 py-20 text-center text-black dark:text-white">
        <h1 className="text-2xl font-semibold">Project not found</h1>

        <Link
          href="/projects"
          className="mt-4 inline-flex text-sm text-neutral-600 hover:text-black dark:text-slate-400 dark:hover:text-white"
        >
          Back to Projects
        </Link>
      </main>
    );
  }

  const isLocalRag =
    project.slug.toLowerCase().includes("rag") ||
    project.title.toLowerCase().includes("rag");

  return (
    <main className="min-h-screen px-4 pt-8 pb-24 text-black dark:text-slate-100 sm:px-6">
      <div className="mx-auto max-w-[850px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition hover:text-black dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-8 text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500 dark:text-slate-400">
            Project Case Study
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {project.title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-neutral-600 dark:text-slate-300">
            {project.longDescription || project.description}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-neutral-200 bg-white/60 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href={project.github || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-black"
            >
              GitHub Repo
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href={project.demo || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-5 py-2.5 text-sm font-medium text-black transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.06] dark:text-white"
            >
              View Demo
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.header>

        <motion.article
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-12 space-y-8 text-[16px] leading-8 text-neutral-700 dark:text-slate-300"
        >
          <section>
            <h2 className="text-2xl font-semibold text-black dark:text-white">
              Overview
            </h2>

            <p className="mt-3">
              This project was built to solve a practical problem through a
              clear and usable software system. The focus was not only on making
              the project work, but also on keeping the structure clean,
              understandable, and easy to improve.
            </p>
          </section>

          {isLocalRag && (
            <>
              <section>
                <h2 className="text-2xl font-semibold text-black dark:text-white">
                  What is LocalRAG?
                </h2>

                <p className="mt-3">
                  LocalRAG is a 100% offline document intelligence system. It
                  allows users to upload documents and ask questions, generate
                  summaries, create quizzes, make flashcards, and prepare
                  exam-style questions without sending documents to the cloud.
                </p>

                <p className="mt-3">
                  The system uses Ollama for local AI inference, llama3.2:3b as
                  the language model, nomic-embed-text for embeddings, BM25 for
                  keyword search, and ChromaDB for vector search.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-black dark:text-white">
                  Key Features
                </h2>

                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Private document chat with source-based answers.</li>
                  <li>Summary generation with key points and important terms.</li>
                  <li>Quiz, flashcard, and exam generation for study use.</li>
                  <li>Hybrid retrieval using BM25 and ChromaDB.</li>
                  <li>No API key, no subscription, and no cloud dependency.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-black dark:text-white">
                  Performance Improvement
                </h2>

                <p className="mt-3">
                  The first version was slow and took more than 8 minutes for a
                  response. After optimization, cached chat responses came down
                  to around 5–7 seconds on CPU-only hardware.
                </p>

                <p className="mt-3">
                  The main improvements came from limiting token generation,
                  sending only relevant document chunks to the model, caching
                  chains, loading the LLM once, and pre-generating study content
                  in the background.
                </p>
              </section>
            </>
          )}
        </motion.article>

        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mt-14">
            <div className="text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-black dark:text-white">
                Screenshots
              </h2>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-neutral-600 dark:text-slate-400">
                Click any screenshot to view it larger.
              </p>
            </div>

            <div className="mx-auto mt-6 grid max-w-[900px] grid-cols-1 gap-4 md:grid-cols-3">
              {project.screenshots.slice(0, 3).map((src, index) => (
                <motion.button
                  key={src}
                  type="button"
                  onClick={() => setSelectedImage(src)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12 * index }}
                  className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white/60 p-2 text-left backdrop-blur-sm transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/[0.06]"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screenshot ${index + 1}`}
                    width={900}
                    height={560}
                    className="h-[180px] w-full rounded-xl object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </motion.button>
              ))}
            </div>
          </section>
        )}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Screenshot preview"
              width={1400}
              height={900}
              className="h-auto max-h-[85vh] w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </main>
  );
}