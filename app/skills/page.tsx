
"use client";

import { motion, type Variants } from "framer-motion";
import { Dices } from "lucide-react";

const skillGroups = [
  {
    title: "LLMs & AGENTIC AI",
    skills: [
      "RAG",
      "Ollama",
      "ChromaDB",
      "BM25 & Hybrid Search",
      "Agents & tool use concepts",
      "Prompt engineering",
    ],
  },
  {
    title: "MACHINE LEARNING",
    skills: [
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "Feature engineering",
      "Model evaluation",
    ],
  },
  {
    title: "COMPUTER VISION",
    skills: [
      "OpenCV",
      "YOLOv8",
      "Object detection",
      "Image processing",
      "OCR",
    ],
  },
  {
    title: "PROGRAMMING & DATA",
    skills: [
      "Python",
      "SQL",
      "JavaScript",
      "TypeScript",
      "NumPy",
      "Pandas",
    ],
  },
  {
    title: "APPLICATIONS & DEPLOYMENT",
    skills: [
      "React",
      "Next.js",
      "Node.js",
      "Flask",
      "FastAPI",
      "REST APIs",
      "Git & GitHub",
      "Gradio",
      "Supabase",
    ],
  },
];

const rowVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: index * 0.09,
      ease: "easeOut",
    },
  }),
};

const skillVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 5,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: "easeOut",
    },
  },
};

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-[#faf8f3] px-5 pb-24 pt-12 text- #e6e6e6 sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-[976px]">
        <header className="mb-10 text-center animate-fade-up">
          <h1 className="text-4xl font-['Archivo',sans-serif] tracking-tight sm:text-5xl">
          Toolkit I use
          </h1>
        </header>

        <section aria-label="Technical skills">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              custom={index}
              variants={rowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 gap-3 border-t border-blue-100 py-5 sm:grid-cols-[208px_minmax(0,1fr)] sm:gap-6 sm:py-[21px]"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="pt-0.5 text-[11px] font-bold uppercase leading-5 tracking-[0.14em] text-black sm:text-xs">
                  {group.title}
                </h2>

                <motion.span
                  initial={{ rotate: -90, opacity: 0 }}
                  whileInView={{ rotate: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.09 + 0.12,
                    ease: "easeOut",
                  }}
                  className="text-blue-700 sm:hidden"
                  aria-hidden="true"
                >
                  <Dices size={14} strokeWidth={1.7} />
                </motion.span>
              </div>

              <motion.div
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.045,
                      delayChildren: 0.1,
                    },
                  },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-wrap items-center gap-x-2 gap-y-2.5 text-[13px] leading-6 sm:gap-x-3"
              >
                {group.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    variants={skillVariants}
                    className="inline-flex items-center gap-x-2 whitespace-normal"
                  >
                    <span className="font-medium text-black transition-colors duration-200 hover:text-blue-700">
                      {skill}
                    </span>

                    {skillIndex < group.skills.length - 1 && (
                      <span
                        className="text-blue-600"
                        aria-hidden="true"
                      >
                        ·
                      </span>
                    )}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}

          <div className="border-t border-blue-100" />
        </section>

      
      </div>
    </main>
  );
}

