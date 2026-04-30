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
    badge: "Core Foundation",
    desc: "Strong programming foundation across scripting, OOP, data handling, and scientific computing.",
    skills: [
      ["Python", 95],
      ["Java", 85],
      ["C/C++", 75],
      ["MATLAB", 99],
      ["R", 90],
      ["SQL", 80],
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    badge: "Model Building",
    desc: "Building intelligent systems with machine learning, neural networks, RAG, and modern AI tooling.",
    skills: [
      ["Machine Learning", 80],
      ["XGBoost", 85],
      ["Random Forest", 88],
      ["LangChain", 75],
      ["TensorFlow", 75],
      ["RAG", 82],
      ["Scikit-learn", 90],
      ["Hugging Face", 80],
      ["PyTorch", 78],
    ],
  },
  {
    title: "Data Science & Analytics",
    icon: BarChart3,
    badge: "Insight Engine",
    desc: "Transforming raw data into useful insights using analysis, visualization, and statistics.",
    skills: [
      ["Pandas", 95],
      ["NumPy", 93],
      ["Matplotlib", 90],
      ["Plotly", 85],
      ["Seaborn", 88],
      ["Power BI", 80],
      ["Statistical Analysis", 97],
    ],
  },
  {
    title: "Computer Vision",
    icon: Eye,
    badge: "Pattern Recognition",
    desc: "Working with image processing, object detection, real-time analysis, and visual AI systems.",
    skills: [
      ["YOLOv8", 92],
      ["OpenCV", 90],
      ["Image Processing", 88],
      ["Object Detection", 93],
      ["Real-time Analysis", 85],
    ],
    pattern: true,
  },
  {
    title: "Full Stack Development",
    icon: Layers,
    badge: "Product Builder",
    desc: "Creating clean frontend interfaces, backend APIs, databases, and complete web applications.",
    skills: [
      ["React", 75],
      ["Flask", 80],
      ["FastAPI", 75],
      ["Node.js", 65],
      ["REST APIs", 85],
      ["Database Design", 80],
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    badge: "Deployment Ready",
    desc: "Deploying, managing, and maintaining applications using cloud, containers, and version control.",
    skills: [
      ["AWS", 65],
      ["Cloud Architecture", 70],
      ["Git & GitHub", 90],
      ["CI/CD", 60],
      ["Docker", 55],
    ],
  },
  {
    title: "Mathematics & CS Core",
    icon: Sigma,
    badge: "Theory Base",
    desc: "Mathematical and computational foundation for AI, algorithms, optimization, and problem solving.",
    skills: [
      ["Linear Algebra", 88],
      ["Probability", 85],
      ["Statistics", 90],
      ["Calculus", 82],
      ["DSA", 86],
      ["System Design", 75],
    ],
  },
  {
    title: "Security & Architecture",
    icon: ShieldCheck,
    badge: "Secure Systems",
    desc: "Understanding secure data handling, encryption basics, API integration, and system-level thinking.",
    skills: [
      ["OOP", 88],
      ["API Integration", 85],
      ["Secure Data Handling", 78],
      ["Encryption Basics", 72],
      ["System Design", 75],
    ],
  },
  {
    title: "Design & Creative Tools",
    icon: Palette,
    badge: "Creative Stack",
    desc: "Designing user interfaces, editing visuals, creating content, and improving product presentation.",
    skills: [
      ["Figma", 65],
      ["Adobe Photoshop", 85],
      ["Lightroom CC", 95],
      ["Premiere Pro", 80],
      ["After Effects", 75],
      ["UI/UX Design", 70],
    ],
  },
];

const highlights = [
  "AI / ML",
  "Computer Vision",
  "Full Stack",
  "Data Science",
  "Pattern Recognition",
  "RAG Systems",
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
      initial={{ opacity: 0, x: 45 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-white/[0.055] dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.085] dark:hover:shadow-[0_14px_40px_rgba(15,23,42,0.45)]"
    >
      {group.pattern && (
        <div className="pointer-events-none absolute inset-0 opacity-20 dark:opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle,#045b96_1px,transparent_1px)] [background-size:18px_18px] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.55)_1px,transparent_1px)]" />
          <motion.div
            animate={{ y: ["-30%", "120%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 top-0 h-16 w-full bg-gradient-to-b from-[#045b96]/20 to-transparent dark:from-white/10"
          />
        </div>
      )}

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-white p-2.5 text-[#045b96] shadow-sm transition group-hover:scale-105 dark:bg-white/[0.08] dark:text-slate-200 dark:shadow-none">
              <Icon className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#045b96] dark:text-slate-100">
                {group.title}
              </h2>
              <p className="mt-1.5 text-xs leading-5 text-slate-600 dark:text-slate-300">
                {group.desc}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#045b96] shadow-sm dark:bg-white/[0.08] dark:text-slate-300 dark:shadow-none">
            {group.badge}
          </span>
        </div>

        <div className="mt-5 space-y-3">
          {visibleSkills.map(([name, value]: [string, number]) => (
            <div key={name}>
              <div className="mb-1 flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span className="truncate font-medium">{name}</span>
                <span className="font-semibold text-[#045b96] dark:text-slate-100">
                  {value}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/70 dark:bg-white/[0.08]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${value}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.75,
                    delay: 0.1 + index * 0.03,
                    ease: "easeOut",
                  }}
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
            className="relative mt-3 overflow-hidden rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#045b96] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-white/[0.08] dark:text-slate-100 dark:shadow-none dark:hover:bg-white/[0.12]"
          >
            <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[45%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/80 to-transparent animate-[shine_2.5s_ease-in-out_infinite]" />
            <span className="relative">
              {isOpen ? "Show less" : "View all skills"}
            </span>
          </button>
        )}
      </div>
    </motion.article>
  );
}

export default function SkillsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <main className="px-4 pt-8 pb-20 text-slate-900 dark:text-slate-100 sm:px-6 sm:pt-10">
      <div className="container max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-5 flex flex-col items-center text-center"
        >
          <h1 className="text-2xl font-semibold tracking-tight text-slate-800 dark:text-slate-100 sm:text-3xl">
            Technical Skill Dashboard
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-1 h-[2px] w-[220px] origin-center rounded-full bg-gradient-to-r from-transparent via-[#045b96] to-transparent dark:via-slate-300 sm:w-[420px] lg:w-[600px]"
          />

          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/30 bg-[#e9edf2]/70 px-3 py-1 text-xs font-medium text-[#045b96] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <SkillCard
              key={group.title}
              group={group}
              index={index}
              expanded={expanded}
              setExpanded={setExpanded}
            />
          ))}
        </div>
      </div>
    </main>
  );
}