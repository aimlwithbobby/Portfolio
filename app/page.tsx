"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import {
  SiGithub,
  SiWhatsapp,
  SiX,
} from "@icons-pack/react-simple-icons";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { BlogCard } from "@/components/blog-card";
import { posts } from "@/lib/blog";

const stack = [
  "Python",
  "SQL",
  "pandas",
  "NumPy",
  "LangChain",
  "ChromaDB",
  "BM25",
  "Ollama",
  "Llama 3.2",
  "Scikit-learn",
  "PyTorch",
  "TensorFlow",
  "YOLOv8",
  "OpenCV",
  "Gradio",
  "Hugging Face",
  "seaborn",
  "FastAPI",
  "Docker",
  "Git",
];

const resumeUrl =
  "https://drive.google.com/file/d/1Lg46jZ9nSFIbWJE5h0HwLz_D8VUG8pRL/view?usp=sharing";

const experience = [
  {
    period: "Aug - Sep 2026",
    role: "Data Analytics with AI Intern",
    organization: "IBM SkillsBuild · AICTE / BharatCares",
  },
  {
    period: "Jun - Sep 2025",
    role: "AI/ML Intern",
    organization: "Pantech Prolabs India",
  },
  {
    period: "Jul - Aug 2025",
    role: "Machine Learning Trainee",
    organization: "Newus.ai",
  },
  {
    period: "Expected 2027",
    role: "B.Tech, Computer Science with specialization in AI and Machine Learning",
    organization: "CT Group of Institutions, Jalandhar",
  },
];

function Label({ children }: { children: string }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
      {children}
    </p>
  );
}

export default function HomePage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const senderEmail = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "Portfolio contact");
    const message = String(data.get("message") ?? "");
    const body = [`Name: ${name}`, `Email: ${senderEmail}`, "", message].join("\n");

    window.location.href = `mailto:bobbybalyanaiml@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    form.reset();
  }

  return (
    <main className="w-full min-w-0">
      <Hero />

      {/* About: bento style */}
      <section
        id="about"
        className="scroll-mt-24 border-t border-white/[0.08] px-5 py-10 sm:px-8 sm:py-12"
      >
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
            01 / About me
          </p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65 }}
            className="mt-10 grid items-center gap-10 md:grid-cols-[300px_1fr] md:gap-16"
          >
            {/* Profile photo */}
            <div className="relative mx-auto aspect-square w-full max-w-[300px] self-center overflow-hidden rounded-full border border-white/10 bg-neutral-900">
              <Image
                src="/profile4.png"
                alt="Bobby Balyan"
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover object-top grayscale transition duration-500 hover:grayscale-0"
              />
            </div>

            {/* Bio */}
            <div className="max-w-2xl self-center">
              <p className="mt-5 max-w-xl text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
                I&apos;m a final-year Computer Science engineering student
                specializing in AI and Machine Learning, interested in the
                connection between mathematical ideas and practical technology.
              </p>
              <h3 className="mt-6 text-lg font-medium leading-snug text-neutral-100 sm:text-xl">
                The moment mathematics started making sense.
              </h3>
              <div className="mt-3 space-y-3 text-sm leading-7 text-neutral-400 sm:text-base">
                <p>
                  I used to think I wasn&apos;t particularly good at
                  mathematics. Formulas felt like things to memorize, rather
                  than ideas to understand. One day, sitting under a tree, I
                  started connecting mathematical concepts to the world around
                  me. Linear algebra began to feel different. Vectors and
                  matrices could represent information, relationships, and
                  patterns instead of just appearing in a textbook.
                </p>
                <p>
                  That shift in perspective sparked my interest in Artificial
                  Intelligence and Machine Learning. I wanted to understand how
                  computers could learn from data and use those patterns to make
                  predictions or solve problems.
                </p>
                <p>
                  Now, I enjoy exploring machine learning, deep learning, data,
                  algorithms, and full-stack development. I like understanding
                  how things work, writing code, and building software that
                  turns an idea into something useful.
                </p>
              </div>
              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-neutral-200 transition-colors hover:border-orange-300/60 hover:text-orange-300"
              >
                More about me
 <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>

          {/* Toolkit */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-12 border-t border-white/10 pt-6"
          >
            <Label>Toolkit</Label>
            <div className="toolkit-marquee mt-4 overflow-hidden">
              <div className="toolkit-track flex w-max gap-2">
                {[0, 1].map((copy) => (
                  <div
                    key={copy}
                    aria-hidden={copy === 1}
                    className="flex shrink-0 gap-2 pr-2"
                  >
                    {stack.map((item) => (
                      <span
                        key={`${copy}-${item}`}
                        className="whitespace-nowrap rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:border-orange-300/60 hover:bg-orange-300/10 hover:text-orange-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="projects"
        className="scroll-mt-24 px-4 pb-12 sm:px-4 sm:pb-16"
      >
        <div className="mx-auto max-w-[1487px]">
          <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div className="pl-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                02 / Selected work
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight text-neutral-100 sm:text-3xl">
                Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="mb-1 mr-6 inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-white"
            >
              All projects <ArrowUpRight size={15} />
            </Link>
          </div>

          <ProjectGrid limit={3} columns={3} showFilters={false} />
        </div>
      </section>

      <section
        id="writing"
        className="scroll-mt-24 border-t border-white/[0.08] px-4 py-10 sm:px-4 sm:py-12"
      >
        <div className="mx-auto max-w-[1487px]">
          <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div className="pl-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                03 / Writing &amp; research
              </p>
              <h2 className="mt-3 text-2xl font-medium tracking-tight text-neutral-100 sm:text-3xl">
                What I&apos;m learning.
              </h2>
            </div>
            <Link
              href="/blog"
              className="mb-1 mr-6 inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-white"
            >
              All writing <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="project-scrollbar overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-5 pl-8 pr-[56px] scroll-pr-[56px] lg:pl-[197px] lg:scroll-pl-[197px]">
            <div
              className="grid w-max gap-4"
              style={{
                gridAutoColumns: "485px",
                gridAutoFlow: "column",
                gridTemplateRows: "285px",
              }}
            >
              {posts.slice(0, 2).map((post, index) => (
                <BlogCard
                  key={post.slug}
                  post={post}
                  index={index}
                  priority={index === 0}
                  compact
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 border-t border-white/10 px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[minmax(0,1fr)_600px] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
              04 / Experience &amp; education
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-neutral-100 sm:text-4xl">
              Experience &amp; education
            </h2>

            <div className="mt-8 space-y-7 border-l border-white/10 pl-6">
              {experience.map((item) => (
                <article key={item.role} className="relative">
                  <span className="absolute -left-[29px] top-1 h-2.5 w-2.5 border border-blue-400 bg-[#090b0f]" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                    {item.period}
                  </p>
                  <h3 className="mt-2 text-sm font-medium text-neutral-200 sm:text-base">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-neutral-500">
                    {item.organization}
                  </p>
                </article>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="w-full max-w-[600px] justify-self-end rounded-2xl border border-slate-200 bg-[#fafafa] p-4 text-slate-900 shadow-[0_18px_60px_rgba(0,0,0,0.18)]"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-orange-600">
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-2 max-w-xl text-base font-normal leading-6 text-slate-950">
              Have an idea, project, or opportunity? I&apos;m always happy to
              connect and discuss interesting work.
            </p>

            <div className="mt-3 border-t border-slate-200 pt-3">
              <p className="text-xs text-slate-500">Email</p>
              <a
                href="mailto:bobbybalyanaiml@gmail.com"
                className="mt-1 inline-flex items-center gap-2 text-sm text-slate-950 hover:text-slate-700"
              >
                <Mail size={15} />
                bobbybalyanaiml@gmail.com
                <ArrowUpRight size={13} />
              </a>
            </div>

            <form onSubmit={handleSubmit} className="mt-3 space-y-2 border-t border-slate-200 pt-3">
              <div className="grid gap-2.5 sm:grid-cols-2">
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#4188F6]"
                />
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#4188F6]"
                />
              </div>
              <input
                name="subject"
                type="text"
                required
                placeholder="Subject"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#4188F6]"
              />
              <textarea
                name="message"
                required
                rows={3}
                placeholder="Tell me about your project..."
                className="w-full resize-y rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#4188F6]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#045b96]"
              >
                <Send size={14} />
                Prepare email
              </button>
              {sent && (
                <p role="status" className="text-xs text-emerald-700">
                  Your email app should open with the message ready to send.
                </p>
              )}
            </form>

            <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-200 pt-3">
              <a href="https://github.com/aimlwithbobby" target="_blank" rel="noreferrer" aria-label="GitHub" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950">
                <SiGithub size={15} />
              </a>
              <a href="https://wa.me/919256792631" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600 transition-colors hover:border-emerald-400 hover:text-emerald-700">
                <SiWhatsapp size={15} />
              </a>
              <a href="https://x.com/bobbybalyan" target="_blank" rel="noreferrer" aria-label="X" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950">
                <SiX size={14} />
              </a>
              <a href="mailto:bobbybalyanaiml@gmail.com" aria-label="Email" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-[#045b96] transition-colors hover:border-blue-400 hover:text-[#4188F6]">
                <Mail size={15} />
              </a>
              <a href={resumeUrl} target="_blank" rel="noreferrer" aria-label="Resume PDF" className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-xs text-slate-600 transition-colors hover:border-red-300 hover:text-red-600">
                <FileText size={14} className="text-red-600" />
                Resume
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}