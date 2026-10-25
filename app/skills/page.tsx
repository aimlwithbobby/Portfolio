
"use client";

import { useState } from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  Eye,
  Layers,
  Server,
  ChevronDown,
} from "lucide-react";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Programming & Data",
    icon: Code2,
    badge: "FOUNDATIONS",
    desc: "Programming and data processing.",
    skills: ["Python", "SQL", "NumPy", "Pandas", "Data Structures"],
  },
  {
    title: "Machine Learning",
    icon: BrainCircuit,
    badge: "MACHINE LEARNING",
    desc: "Predictive models, feature engineering, and evaluation.",
    skills: [
      "Scikit-learn",
      "Supervised Learning",
      "Unsupervised Learning",
      "Random Forest",
      "XGBoost",
      "Feature Engineering",
      "Model Evaluation",
      "Statistics",
    ],
  },
  {
    title: "Deep Learning",
    icon: BrainCircuit,
    badge: "DEEP LEARNING",
    desc: "Neural networks and deep learning frameworks.",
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
    title: "Computer Vision",
    icon: Eye,
    badge: "COMPUTER VISION",
    desc: "Image understanding and object detection.",
    skills: [
      "OpenCV",
      "YOLOv8",
      "Object Detection",
      "Image Processing",
      "OCR",
      "Image Annotation",
      "Video Inference",
      "Webcam Inference",
    ],
  },
  {
    title: "Generative AI & RAG",
    icon: Database,
    badge: "GENERATIVE AI",
    desc: "LLM applications and document retrieval.",
    skills: [
      "LLMs",
      "RAG",
      "Ollama",
      "ChromaDB",
      "Text Embeddings",
      "BM25",
      "Hybrid Search",
      "Document Chunking",
    ],
  },
  {
    title: "Backend & AI Deployment",
    icon: Server,
    badge: "DEPLOYMENT",
    desc: "APIs and deployable AI applications.",
    skills: [
      "Flask",
      "FastAPI",
      "REST APIs",
      "Gradio",
      "Hugging Face Spaces",
      "Git",
      "GitHub",
      "Google Colab",
    ],
  },
  {
    title: "Full Stack Development",
    icon: Layers,
    badge: "APPLICATIONS",
    desc: "Building interfaces for complete applications.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Supabase",
      "SQL Databases",
    ],
  },
];

function SkillRow({
  group,
  index,
}: {
  group: (typeof skillGroups)[number];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const Icon = group.icon;

  const visibleSkills = expanded
    ? group.skills
    : group.skills.slice(0, 5);

  const remaining = group.skills.length - 5;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, delay: (index % 3) * 0.05 }}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_3px_14px_rgba(15,23,42,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_8px_24px_rgba(37,99,235,0.09)] dark:border-slate-800 dark:bg-slate-950 dark:shadow-[0_3px_14px_rgba(0,0,0,0.12)] dark:hover:border-blue-900"
    >
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:border-blue-950 dark:bg-blue-950/60 dark:text-blue-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
          <Icon size={19} strokeWidth={1.8} />
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <p className="mb-1.5 text-[9px] font-semibold tracking-[0.17em] text-blue-600 dark:text-blue-400">
            {group.badge}
          </p>

          <h2 className="text-base font-semibold tracking-tight text-slate-950 dark:text-white">
            {group.title}
          </h2>
        </div>
      </div>

      <p className="mb-4 text-sm leading-5 text-slate-500 dark:text-slate-400">
        {group.desc}
      </p>

      <div className="flex flex-wrap content-start gap-2">
        {visibleSkills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-slate-200/90 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-900 dark:hover:bg-blue-950/40 dark:hover:text-blue-300"
          >
            {skill}
          </span>
        ))}
      </div>

      {remaining > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-4 flex w-fit items-center gap-1.5 rounded-md py-1 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
        >
          {expanded ? "Show less" : `View ${remaining} more`}

          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </button>
      )}
    </motion.article>
  );
}

export default function SkillsPage() {
  return (
    <main className="min-h-screen px-4 pb-20 pt-8 text-slate-950 dark:text-slate-100 sm:px-6 sm:pt-12">
      <div className="mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
            TECHNICAL EXPERTISE
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Skills &{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Tools
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400 sm:text-base">
            Technologies and techniques I use to build machine learning
            models, AI applications, and complete software projects.
          </p>
        </motion.header>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <SkillRow
              key={group.title}
              group={group}
              index={index}
            />
          ))}
        </section>
      </div>
    </main>
  );
}
