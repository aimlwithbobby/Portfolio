"use client";

import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Database,
  Eye,
  Workflow,
  Server,
} from "lucide-react";

const skillCards = [
  {
    title: "Programming & Data",
    subtitle: "Core technical foundations",
    icon: Code2,
    skills: [
      "Python",
      "SQL",
      "NumPy",
      "Pandas",
      "Data Preprocessing",
      "Exploratory Data Analysis",
    ],
  },
  {
    title: "Machine Learning",
    subtitle: "Building and evaluating models",
    icon: BrainCircuit,
    skills: [
      "Scikit-learn",
      "Supervised Learning",
      "Unsupervised Learning",
      "Feature Engineering",
      "Model Evaluation",
      "Model Selection",
    ],
  },
  {
    title: "Deep Learning",
    subtitle: "Neural networks and training",
    icon: BrainCircuit,
    skills: [
      "PyTorch",
      "TensorFlow",
      "Neural Networks",
      "CNNs",
      "Transfer Learning",
      "Model Training",
    ],
  },
  {
    title: "Generative AI & RAG",
    subtitle: "LLM-powered applications",
    icon: Database,
    skills: [
      "LLMs",
      "Retrieval-Augmented Generation",
      "Text Embeddings",
      "Vector Search",
      "ChromaDB",
      "Ollama",
      "Hybrid Retrieval",
    ],
  },
  {
    title: "Computer Vision",
    subtitle: "Image and video intelligence",
    icon: Eye,
    skills: [
      "OpenCV",
      "YOLOv8",
      "Object Detection",
      "Image Processing",
      "OCR",
      "Image Classification",
    ],
  },
  {
    title: "Deployment & MLOps",
    subtitle: "Taking models into applications",
    icon: Server,
    skills: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "Git & GitHub",
      "Docker",
      "Gradio",
      "Model Deployment",
    ],
  },
];

export function SkillsShowcase() {
  return (
    <section className="section-padding px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#045b96] dark:text-blue-300">
            Skills & Technologies
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            The tools behind what I build.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
            Machine learning, deep learning, generative AI, and computer
            vision — the tools I use to turn data and models into practical
            AI applications.
          </p>
        </div>

        {/* Skills grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skillCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: (index % 3) * 0.06,
                }}
                viewport={{ once: true, amount: 0.15 }}
                className="group rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#4188F6]/50 hover:shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-slate-900/50 dark:hover:border-blue-400/40 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#4188F6]/20 bg-[#4188F6]/10 text-[#045b96] dark:text-blue-300">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <div className="min-w-0 pt-0.5">
                    <h3 className="text-base font-semibold tracking-tight">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {card.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700 transition-colors hover:border-[#4188F6]/40 hover:bg-[#4188F6]/5 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 text-sm leading-6 text-muted-foreground">
          Focused on building reliable models, explainable AI systems, and
          deployable machine learning applications.
        </p>
      </div>
    </section>
  );
}