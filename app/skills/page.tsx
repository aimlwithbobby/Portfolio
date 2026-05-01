"use client";

import { useState } from "react";
import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Eye,
  Layers,
  Palette,
  ShieldCheck,
  Sigma,
} from "lucide-react";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    badge: "Core",
    desc: "Programming foundation for scripting, OOP, data handling, and scientific computing.",
    skills: [
      ["Python", 90],
      ["Java", 70],
      ["C/C++", 75],
      ["MATLAB", 80],
      ["R", 78],
      ["SQL", 75],
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    badge: "AI/ML",
    desc: "Model building, RAG systems, neural networks, and applied AI workflows.",
    skills: [
      ["Machine Learning", 80],
      ["XGBoost", 80],
      ["Random Forest", 80],
      ["LangChain", 75],
      ["TensorFlow", 70],
      ["RAG", 80],
      ["Scikit-learn", 80],
      ["Hugging Face", 78],
      ["PyTorch", 70],
    ],
  },
  {
    title: "Data Science & Analytics",
    icon: BarChart3,
    badge: "Data",
    desc: "Data analysis, visualization, statistics, and insight generation.",
    skills: [
      ["Pandas", 90],
      ["NumPy", 90],
      ["Matplotlib", 80],
      ["Plotly", 75],
      ["Seaborn", 88],
      ["Power BI", 80],
      ["Statistical Analysis", 90],
    ],
  },
  {
    title: "Computer Vision",
    icon: Eye,
    badge: "Vision",
    desc: "Image processing, object detection, and real-time visual AI systems.",
    skills: [
      ["YOLOv8", 80],
      ["OpenCV", 80],
      ["Image Processing", 80],
      ["Object Detection", 90],
      ["Real-time Analysis", 80],
    ],
  },
  {
    title: "Full Stack Development",
    icon: Layers,
    badge: "Web",
    desc: "Frontend interfaces, backend APIs, databases, and complete applications.",
    skills: [
      ["React", 75],
      ["Flask", 80],
      ["FastAPI", 75],
      ["Node.js", 68],
      ["REST APIs", 80],
      ["Database Design", 75],
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    badge: "Deploy",
    desc: "Deployment, version control, cloud basics, and development workflow.",
    skills: [
      ["AWS", 60],
      ["Cloud Architecture", 70],
      ["Git & GitHub", 80],
      ["CI/CD", 60],
      ["Docker", 55],
    ],
  },
  {
    title: "Mathematics & CS Core",
    icon: Sigma,
    badge: "Theory",
    desc: "Mathematical foundation for AI, algorithms, and analytical thinking.",
    skills: [
      ["Linear Algebra", 80],
      ["Probability", 85],
      ["Statistics", 80],
      ["Calculus", 70],
      ["DSA", 75],
      ["System Design", 75],
    ],
  },
  {
    title: "Security & Architecture",
    icon: ShieldCheck,
    badge: "Systems",
    desc: "Secure data handling, API integration, OOP, and system design thinking.",
    skills: [
      ["OOP", 80],
      ["API Integration", 80],
      ["Secure Data Handling", 75],
      ["Encryption Basics", 73],
      ["System Design", 75],
    ],
  },
];

function SkillCard({
  group,
  index,
  expanded,
  setExpanded,
}: {
  group: any;
  index: number;
  expanded: string | null;
  setExpanded: (value: string | null) => void;
}) {
  const Icon = group.icon;
  const isOpen = expanded === group.title;
  const visibleSkills = isOpen ? group.skills : group.skills.slice(0, 5);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-xl border border-[#045b96]/30 bg-[#e9edf2]/70 p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(4,91,150,0.15)] dark:border-white/10 dark:bg-white/[0.06] dark:hover:border-white/20 dark:hover:bg-white/[0.08]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#045b96]/10 to-transparent blur-xl" />
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2">
            <div className="rounded-full border border-[#045b96]/20 bg-white/80 p-2 text-[#045b96] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.08] dark:text-slate-200">
              <Icon className="h-4 w-4" />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#045b96] dark:text-slate-100">
                {group.title}
              </h2>

              <p className="mt-1 text-[11px] leading-5 text-slate-600 dark:text-slate-300">
                {group.desc}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-[#045b96]/20 bg-white/70 px-2 py-0.5 text-[10px] font-medium text-[#045b96] dark:border-white/10 dark:bg-white/[0.08] dark:text-slate-300">
            {group.badge}
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {visibleSkills.map(([name, value]: [string, number]) => (
            <div key={name}>
              <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300">
                <span className="truncate">{name}</span>
                <span className="font-medium text-[#045b96] dark:text-slate-100">
                  {value}%
                </span>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-white/80 dark:bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="h-full rounded-full bg-[#045b96] dark:bg-slate-200"
                />
              </div>
            </div>
          ))}
        </div>

        {group.skills.length > 5 && (
          <button
            type="button"
            onClick={() => setExpanded(isOpen ? null : group.title)}
            className="mt-3 text-[11px] font-semibold text-[#045b96] transition hover:text-black dark:text-slate-300 dark:hover:text-white"
          >
            {isOpen ? "Show less" : "View all"}
          </button>
        )}
      </div>
    </motion.article>
  );
}

export default function SkillsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <main className="min-h-screen px-4 pt-6 pb-24 text-black dark:text-slate-100 sm:px-6">
      <div className="mx-auto max-w-[1000px]">
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-3 text-center"
        >
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Tech & Skills
          </h1>

          <p className="mx-auto mt-1 max-w-[700px] text-sm leading-6 text-black dark:text-slate-300">
            A focused overview of the tools and technologies I use while
            building projects, solving practical problems, and improving my work
            across AI, data, and full-stack development.
          </p>
        </motion.header>

        <section className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <SkillCard
              key={group.title}
              group={group}
              index={index}
              expanded={expanded}
              setExpanded={setExpanded}
            />
          ))}
        </section>
      </div>
    </main>
  );
}