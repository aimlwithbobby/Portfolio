"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const sideLinks = [
  { label: "Introduction", href: "#introduction" },
  { label: "Project & Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Technical Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

/*  Brand SVG Icons  */
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/*  Shared pill classes  */
const pillBase =
  "inline-flex items-center gap-1 rounded-full bg-white px-2 py-2 text-sm font-medium text-black transition hover:text-white hover:bg-[#045B96] dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200";
const iconPill =
  "inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200";

export default function AboutPage() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed");
      setFormState("sent");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setFormState("error");
    }
  }

  return (
    <main className="min-h-screen px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[300px_minmax(0,1fr)]">

        {/*  LEFT SIDE  */}
        <aside className="hidden h-[calc(100vh-6rem)] lg:sticky lg:top-24 lg:block">
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, x: -35, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="group relative"
            >
              <div className="absolute -inset-5 -z-10 rounded-full bg-slate-300/30 blur-2xl transition group-hover:bg-slate-400/40 dark:bg-white/10 dark:group-hover:bg-white/15" />
              <div className="h-[280px] w-[280px] overflow-hidden rounded-full border-2 border-white shadow-[0_0_30px_rgba(255,255,255,0.6)] dark:border-white/20 dark:shadow-[0_0_35px_rgba(148,163,184,0.18)]">
                <Image
                  src="/profile.png"
                  alt="Bobby profile"
                  width={300}
                  height={300}
                  className="h-full w-full translate-y-2 scale-105 rounded-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
                  priority
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-1 text-center"
            >
              <h2 className="text-xl font-semibold text-[#2d6f9f] dark:text-slate-100">
                Bobby Balyan
              </h2>
              <p className="mt-0.2 text-sm font-semibold leading-6 text-[#045c97] dark:text-slate-300">
                AI/ML Engineer · Full Stack Builder
              </p>
              <div className="mt-0.2 flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-400">
                Punjab, India
              </div>
            </motion.div>

            <motion.nav
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-8 hidden w-full lg:block"
            >
              <ul className="space-y-3">
                {sideLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block rounded-full bg-white px-4 py-2 text-sm font-medium text-black shadow-[0_6px_18px_rgba(0,0,0,0.08)] transition-all duration-300 hover:translate-x-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)] dark:border dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:shadow-none dark:backdrop-blur-xl dark:hover:bg-white/[0.1]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </div>
        </aside>

        {/*  RIGHT SIDE  */}
        <motion.section
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="min-w-0 pr-2 lg:h-[calc(100vh-6rem)] lg:overflow-y-auto"
        >

          {/*  INTRODUCTION  */}
          <section id="introduction" className="scroll-mt-28">
            <p className="text-2xl font-semibold text-[#2d6f9f] dark:text-slate-100">
              About Me
            </p>
            <div className="mt-3 rounded-[20px] border border-white/40 bg-white/45 p-7 backdrop-blur-xl shadow-[0_10px_40px_rgba(56,123,173,0.10)] dark:border-white/10 dark:bg-[#0f1f2e]/80">
            <div className="space-y-3 text-[4rem] font-semibold leading-7 text-black dark:text-white">
  </div>
              <p>
                I'm Bobby, computer science student working across machine
                learning and full stack development, with a strong interest in
                pattern recognition and practical AI applications.
              </p>
              <p>
                I enjoy building AI and machine learning projects that solve
                real-world problems. What interests me most is understanding how
                systems learn from data, recognize meaningful patterns, and turn
                that into something useful for people.
              </p>
              <p>
                I also like working across the full stack, from designing clean
                interfaces to building backend systems and APIs that make
                applications smarter and more useful.
              </p>
            </div>

            {/*  Intro pills — same style as contact  */}
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <a href="#contact" className={pillBase}>
                <Mail className="h-4 w-4" />
                Contact Details
              </a>
              <a
                href="https://github.com/aimlwithbobbybalyan"
                target="_blank"
                rel="noopener noreferrer"
                className={iconPill}
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/bobby-balyan-9b1b1127a"
                target="_blank"
                rel="noopener noreferrer"
                className={iconPill}
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/_bobbybalyan"
                target="_blank"
                rel="noopener noreferrer"
                className={iconPill}
              >
                <XIcon className="h-4 w-4" />
              </a>
            </div>
          </section>

          {/*  EXPERIENCE  */}
          <section id="experience" className="mt-3 scroll-mt-28">
            <h2 className="text-2xl font-semibold text-[#2d6f9f] dark:text-slate-100">
              Projects &amp; Experience
            </h2>

            <div className="mt-3 rounded-[20px] border border-white/40 bg-white/45 p-7 backdrop-blur-xl shadow-[0_10px_40px_rgba(56,123,173,0.10)] dark:border-white/10 dark:bg-[#0f1f2e]/80">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                AI &amp; ML Engineer · Full Stack Developer
              </h3>
              <p className="text-sm text-muted-foreground dark:text-slate-400">
                Self-driven Projects · 2024 — Present
              </p>
              <p className="mt-1 text-sm leading-7 text-slate-700 dark:text-slate-300">
                Working across Artificial Intelligence, Machine Learning,
                Computer Vision, and Full Stack Development. Built multiple
                real-world projects focusing on practical applications, system
                design, and performance-driven solutions.
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
                <li>Developed computer vision systems using YOLO and OpenCV</li>
                <li>Built ML models for predictive analysis and data-driven insights</li>
                <li>Created full stack applications using React, FastAPI, and JavaScript</li>
                <li>Worked with real-world datasets for training and evaluation</li>
                <li>Focused on pattern recognition and practical AI problem solving</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Python", "React", "JavaScript", "YOLO", "Computer Vision", "AI/ML"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-300 bg-white/40 px-2 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4">
                <h4 className="text-base font-semibold text-[#2d6f9f] dark:text-slate-100">
                  Local RAG System (Offline AI Assistant)
                </h4>
                <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-300">
                  Developed a fully offline Retrieval-Augmented Generation (RAG)
                  system for document understanding and question answering.
                  Implemented hybrid retrieval using BM25 and vector embeddings,
                  and integrated local LLMs to ensure private, low-latency inference.
                </p>
                <Link
                  href="/projects"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#2d6f9f] hover:underline dark:text-slate-200"
                >
                  View Project →
                </Link>
              </div>

              <div className="mt-4">
                <h4 className="text-base font-semibold text-[#2d6f9f] dark:text-slate-100">
                  Pothole-Detection CV
                </h4>
                <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-300">
                  A real-time pothole detection system leveraging deep learning
                  and YOLOv8 object detection, trained on annotated datasets,
                  enabling automated inference on images, videos, and live
                  streams via a scalable web interface.
                </p>
                <Link
                  href="/projects/gesture-recognition-app"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#2d6f9f] hover:underline dark:text-slate-200"
                >
                  View Project →
                </Link>
              </div>
            </div>
          </section>

          {/*  EDUCATION  */}
          <section id="education" className="mt-1 scroll-mt-28">
            <h2 className="text-2xl font-semibold text-[#2d6f9f] dark:text-slate-100">
              Education
            </h2>

            <div className="mt-3 rounded-[20px] border border-white/40 bg-white/45 p-7 backdrop-blur-xl shadow-[0_10px_40px_rgba(56,123,173,0.10)] dark:border-white/10 dark:bg-[#0f1f2e]/80">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Bachelor of Technology (B.Tech) in CSE with AI and Machine Learning Specialization
              </h3>
              <p className="mt-1 text-sm text-muted-foreground dark:text-slate-400">
                I.K. GUJRAL PUNJAB TECHNICAL UNIVERSITY
              </p>
              <p className="text-sm text-muted-foreground dark:text-slate-400">2023 — Present</p>
              <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-300">
                Focused on machine learning, full stack development, data science,
                computer networks, and practical software engineering.
              </p>

              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                Senior Secondary Education (Class XII)
              </h3>
              <p className="mt-1 text-sm text-muted-foreground dark:text-slate-400">
                Dayanand Model Senior Secondary School
              </p>
              <p className="text-sm text-muted-foreground dark:text-slate-400">
                2021 — 2023 · PCM · HPBOSE
              </p>

              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                Secondary Education (Class X)
              </h3>
              <p className="mt-1 text-sm text-muted-foreground dark:text-slate-400">
                Dayanand Model Senior Secondary School
              </p>
              <p className="text-sm text-muted-foreground dark:text-slate-400">
                2020 — 2021 · HPBOSE
              </p>
            </div>
          </section>

          {/*  SKILLS  */}
          <section id="skills" className="mt-1 scroll-mt-28">
            <h2 className="text-2xl font-semibold text-[#2d6f9f] dark:text-slate-100">
              Technical Skills
            </h2>

            <div className="mt-3 rounded-[20px] border border-white/40 bg-white/45 p-7 backdrop-blur-xl shadow-[0_10px_40px_rgba(56,123,173,0.10)] dark:border-white/10 dark:bg-[#0f1f2e]/80">
              <div className="space-y-4 text-sm leading-6 text-slate-700 dark:text-slate-300">
                <p>
                  <span className="font-semibold text-[#2d6f9f] dark:text-slate-100">Programming Languages: </span>
                  Java, Python, C, C++, Kotlin, BASH Scripting, SQL, HTML, CSS,
                  JavaScript, PHP (Basics), MATLAB, R, Linux Scripting
                </p>
                <p>
                  <span className="font-semibold text-[#2d6f9f] dark:text-slate-100">Artificial Intelligence &amp; Machine Learning: </span>
                  NumPy, Pandas, Matplotlib, Seaborn, TensorFlow, Scikit-learn, Computer Vision
                </p>
                <p>
                  <span className="font-semibold text-[#2d6f9f] dark:text-slate-100">Data Structures &amp; Algorithms: </span>
                  Competitive Programming, Optimized Algorithm Design
                </p>
                <p>
                  <span className="font-semibold text-[#2d6f9f] dark:text-slate-100">Cloud &amp; DevOps: </span>
                  AWS (Basics), Firebase, Streamlit
                </p>
                <p>
                  <span className="font-semibold text-[#2d6f9f] dark:text-slate-100">Version Control &amp; Collaboration: </span>
                  Git, GitHub
                </p>
                <p>
                  <span className="font-semibold text-[#2d6f9f] dark:text-slate-100">Mathematical &amp; Computational Skills: </span>
                  Linear Algebra, Probability &amp; Statistics, Calculus,
                  Discrete Mathematics, Differential Equations, Complex Mathematics
                </p>
                <p>
                  <span className="font-semibold text-[#2d6f9f] dark:text-slate-100">Software Architecture &amp; Design: </span>
                  OOP, System Design, API Integration
                </p>
                <p>
                  <span className="font-semibold text-[#2d6f9f] dark:text-slate-100">Cybersecurity &amp; Authentication: </span>
                  Secure Data Handling, Encryption Basics
                </p>
                <p className="pt-2 text-slate-500 dark:text-slate-400">
                  Problem-Solving &amp; Analytical Thinking · Leadership &amp; Teamwork ·
                  Communication &amp; Public Speaking · Time Management &amp; Multitasking ·
                  Creativity &amp; Innovation · Attention to Detail
                </p>
              </div>
            </div>
          </section>

          {/*  CONTACT  */}
          <section id="contact" className="mt-1 scroll-mt-28 pb-8">
            <div className="mt-2 rounded-[20px] border border-[#00e1ff]/40 bg-[#DAF1FB]/100 p-7 backdrop-blur-xl shadow-[0_10px_40px_rgba(56,123,173,0.10)] dark:border-white/10 dark:bg-[#0f1f2e]/80">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                Let's build something
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-black dark:text-slate-400">
                The fastest way to reach me is email, I read everything.
                <br />
                Otherwise GitHub, LinkedIn, or X all work.
              </p>

              {/*  Contact pills — exact match to user's code  */}
              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                <a href="mailto:bobbybalyanaiml@gmail.com" className={pillBase}>
                  <Mail className="h-4 w-4" />
                  bobbybalyanaiml@gmail.com
                </a>
                <a
                  href="https://github.com/aimlwithbobbybalyan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={iconPill}
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/bobby-balyan-9b1b1127a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={iconPill}
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://x.com/_bobbybalyan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={iconPill}
                >
                  <XIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </section>

        </motion.section>
      </div>
    </main>
  );
}