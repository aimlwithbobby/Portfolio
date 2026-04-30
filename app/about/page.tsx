"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail, Link2 } from "lucide-react";
import { motion } from "framer-motion";

const sideLinks = [
  { label: "Introduction", href: "#introduction" },
  { label: " Project & Experience ", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Technical Skills", href: "#skills" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[300px_minmax(0,1fr)]">
        {/* LEFT SIDE */}
        <aside className="hidden h-[calc(100vh-6rem)] lg:sticky lg:top-24 lg:block">
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, x: -35, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="group relative"
            >
              <div className="absolute -inset-5 -z-10 rounded-full bg-slate-300/30 blur-2xl transition group-hover:bg-slate-400/40 dark:bg-white/10 dark:group-hover:bg-white/15" />

              <div className="h-[280px] w-[280px] overflow-hidden rounded-full border-2 border-black shadow-[0_0_30px_rgba(255,255,255,0.6)] dark:border-white/20 dark:shadow-[0_0_35px_rgba(148,163,184,0.18)]">
                <Image
                  src="/profile.jpg"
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
              <h2 className="text-xl font-semibold text-[#045b96] dark:text-slate-100">
                Bobby Balyan
              </h2>

              <p className="mt-0.2 text-sm font-semibold leading-6 text-[#045c97] dark:text-slate-300">
                AI/ML Engineer · Full Stack Builder
              </p>

              <div className="mt-0.2 flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-400">
                Rajasthan/India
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

        {/* RIGHT SIDE */}
        <motion.section
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="min-w-0 pr-2 lg:h-[calc(100vh-6rem)] lg:overflow-y-auto"
        >
          <section id="introduction" className="scroll-mt-28">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#045D97] dark:text-slate-400">
              About Me
            </p>

            <div className="mt-2 space-y-2 text-[1rem] font-semibold leading-6 text-[#475569] dark:text-slate-300">
              <p>
                I’m Bobby, computer science student working across machine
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

            <div className="mt-3 flex flex-wrap gap-3">
              {[
                {
                  label: "GitHub",
                  href: "https://github.com/aimlwithbobbybalyan",
                  icon: Github,
                },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/bobby-balyan-9b1b1127a",
                  icon: Linkedin,
                },
                { label: "Email", href: "mailto:your@email.com", icon: Mail },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.35 + index * 0.08,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group relative inline-flex h-10 items-center gap-2 overflow-hidden rounded-full border border-white/30 bg-white/60 px-4 text-sm font-medium text-slate-800 shadow-[0_6px_18px_rgba(0,0,0,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.1)] dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-100 dark:shadow-none dark:hover:bg-white/[0.1]"
                    >
                      <span className="pointer-events-none absolute inset-y-0 left-[-60%] w-[40%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />
                      <Icon className="h-4 w-4 text-[#045b96] dark:text-slate-300" />
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>

          <section id="experience" className="mt-3 scroll-mt-28">
            <h2 className="text-2xl font-semibold text-[#045b96] dark:text-slate-100">
              Projects & Experience
            </h2>

            <div className="mt-1 rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                AI & ML Engineer · Full Stack Developer
              </h3>

              <p className="text-sm text-muted-foreground dark:text-slate-400">
                Self-driven Projects · 2024 — Present
              </p>

              <p className="mt-1 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Working across Artificial Intelligence, Machine Learning,
                Computer Vision, and Full Stack Development. Built multiple
                real-world projects focusing on practical applications, system
                design, and performance-driven solutions.
              </p>

              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
                <li>Developed computer vision systems using YOLO and OpenCV</li>
                <li>Built ML models for predictive analysis and data-driven insights</li>
                <li>Created full stack applications using React, FastAPI, and JavaScript</li>
                <li>Worked with real-world datasets for training and evaluation</li>
                <li>Focused on pattern recognition and practical AI problem solving</li>
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {["Python", "React", "JavaScript", "YOLO", "Computer Vision", "AI/ML"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-300 bg-white/40 px-2 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="mt-4">
                <h4 className="text-base font-semibold text-[#045b96] dark:text-slate-100">
                  Local RAG System (Offline AI Assistant)
                </h4>

                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Developed a fully offline Retrieval-Augmented Generation (RAG)
                  system for document understanding and question answering.
                  Implemented hybrid retrieval using BM25 and vector embeddings,
                  and integrated local LLMs to ensure private, low-latency
                  inference.
                </p>

                <Link
                  href="/projects"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#045b96] hover:underline dark:text-slate-200"
                >
                  View Project →
                </Link>
              </div>

              <div className="mt-4">
                <h4 className="text-base font-semibold text-[#045b96] dark:text-slate-100">
                  Pothole-Detection CV
                </h4>

                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  A real-time pothole detection system leveraging deep learning
                  and YOLOv8 object detection, trained on annotated datasets,
                  enabling automated inference on images, videos, and live
                  streams via a scalable web interface.
                </p>

                <Link
                  href="/projects/gesture-recognition-app"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#045b96] hover:underline dark:text-slate-200"
                >
                  View Project →
                </Link>
              </div>
            </div>
          </section>

          <section id="education" className="mt-1 scroll-mt-28">
            <h2 className="text-2xl font-semibold text-[#045b96] dark:text-slate-100">
              Education
            </h2>

            <div className="mt-1 rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Bachelor of Technology (B.Tech) in CSE with AI and Machine
                learning specialization
              </h3>

              <p className="mt-1 text-sm text-muted-foreground dark:text-slate-400">
                I.K. GUJRAL PUNJAB TECHNICAL UNIVERSITY
              </p>

              <p className="text-sm text-muted-foreground dark:text-slate-400">
                2023 — Present
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Focused on machine learning, full stack development, data
                science, computer networks, and practical software engineering.
              </p>

              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                Senior Secondary Education (Class XII)
              </h3>

              <p className="mt-1 text-sm text-muted-foreground dark:text-slate-400">
                Dayanand Model senior secondary school
              </p>

              <p className="text-sm text-muted-foreground dark:text-slate-400">
                2021 — 2023 with PCM HPBOSE
              </p>

              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                Secondary Education (Class X)
              </h3>

              <p className="mt-1 text-sm text-muted-foreground dark:text-slate-400">
                Dayanand Model senior secondary school
              </p>

              <p className="text-sm text-muted-foreground dark:text-slate-400">
                2020 — 2021 HPBOSE
              </p>
            </div>
          </section>

          <section id="skills" className="mt-1 scroll-mt-28 pb-8">
            <h2 className="text-2xl font-semibold text-[#045b96] dark:text-slate-100">
              Technical Skills
            </h2>

            <div className="mt-1 rounded-[14px] border border-white/30 bg-[#e9edf2]/70 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06]">
              <div className="space-y-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <p>
                  <span className="font-semibold text-[#045b96] dark:text-slate-100">
                    Programming Languages:
                  </span>{" "}
                  Java, Python, C, C++, Kotlin, BASH Scripting, SQL, HTML, CSS,
                  JavaScript, PHP (Basics), MATLAB, R, Linux Scripting
                </p>

                <p>
                  <span className="font-semibold text-[#045b96] dark:text-slate-100">
                    Artificial Intelligence & Machine Learning:
                  </span>{" "}
                  NumPy, Pandas, Matplotlib, Seaborn, TensorFlow, Scikit-learn,
                  Computer Vision
                </p>

                <p>
                  <span className="font-semibold text-[#045b96] dark:text-slate-100">
                    Data Structures & Algorithms:
                  </span>{" "}
                  Competitive Programming, Optimized Algorithm Design
                </p>

                <p>
                  <span className="font-semibold text-[#045b96] dark:text-slate-100">
                    Cloud & DevOps:
                  </span>{" "}
                  AWS (Basics), Firebase, Streamlit
                </p>

                <p>
                  <span className="font-semibold text-[#045b96] dark:text-slate-100">
                    Version Control & Collaboration:
                  </span>{" "}
                  Git, GitHub
                </p>

                <p>
                  <span className="font-semibold text-[#045b96] dark:text-slate-100">
                    Mathematical & Computational Skills:
                  </span>{" "}
                  Linear Algebra, Probability & Statistics, Calculus, Discrete
                  Mathematics, Differential Equations, Complex Mathematics
                </p>

                <p>
                  <span className="font-semibold text-[#045b96] dark:text-slate-100">
                    Software Architecture & Design:
                  </span>{" "}
                  OOP, System Design, API Integration
                </p>

                <p>
                  <span className="font-semibold text-[#045b96] dark:text-slate-100">
                    Cybersecurity & Authentication:
                  </span>{" "}
                  Secure Data Handling, Encryption Basics
                </p>

                <p className="pt-2 text-slate-500 dark:text-slate-400">
                  Problem-Solving & Analytical Thinking · Leadership & Teamwork ·
                  Communication & Public Speaking · Time Management &
                  Multitasking · Creativity & Innovation · Attention to Detail
                </p>
              </div>
            </div>
          </section>
        </motion.section>
      </div>
    </main>
  );
}