"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  UserRound,
} from "lucide-react";

const resumeUrl =
  "https://drive.google.com/file/d/1Lg46jZ9nSFIbWJE5h0HwLz_D8VUG8pRL/view?usp=sharing";

const email = "bobbybalyanaiml@gmail.com";
const githubUrl = "https://github.com/bobby-balyan";
const linkedinUrl =
  "https://www.linkedin.com/in/bobbybalyan";
const xUrl = "https://x.com/_bobbybalyan";

// Replace 91XXXXXXXXXX with your WhatsApp number.
// Include country code 91, without +, spaces, or dashes.
const whatsappUrl = "https://wa.me/919256792631";

const navigation = [
  { label: "Introduction", href: "#introduction", icon: UserRound },
  { label: "Experience", href: "#experience", icon: BriefcaseBusiness },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Technical Skills", href: "#skills", icon: Code2 },
  { label: "Contact", href: "#contact", icon: Mail },
];

const experiences = [
  {
    role: "Data Analytics with AI Intern",
    company: "IBM SkillsBuild",
    organization: "AICTE · BharatCares",
    location: "Virtual",
    period: "Aug 2026 – Sep 2026",
    description:
      "Worked through an industry-focused learning experience covering data analytics and AI, including data preparation, exploratory analysis, and customer churn analysis.",
    tags: ["Data Analytics", "Python", "AI", "Customer Churn"],
  },
  {
    role: "AI/ML Intern",
    company: "Pantech Prolabs India",
    organization: "Pantech.AI",
    location: "Remote",
    period: "Jun 2025 – Sep 2025",
    description:
      "Completed a three-month internship focused on artificial intelligence, machine learning, deep learning, computer vision, and data science through practical project work.",
    tags: ["Python", "Machine Learning", "Deep Learning", "Computer Vision"],
  },
  {
    role: "AI/ML Trainee",
    company: "Newus.ai",
    organization: "Training Program",
    location: "On-site",
    period: "Jul 2025 – Aug 2025",
    description:
      "Participated in a practical training program focused on developing AI/ML knowledge and applying technical concepts to project-based tasks.",
    tags: ["AI/ML", "Python", "Project-Based Learning"],
  },
];

const projects = [
  {
    title: "LocalRAG — Local AI Knowledge Assistant",
    description:
      "A locally running retrieval-augmented generation system that searches personal documents and generates answers with relevant citations.",
    stack: ["Python", "Flask", "Ollama", "ChromaDB", "BM25"],
    href: "https://github.com/aimlwithbobbybalyan/Local-RAG-system",
  },
  {
    title: "Real-Time Pothole Detection System",
    description:
      "A computer vision application using YOLOv8 to detect potholes from images, videos, and webcam input.",
    stack: ["Python", "YOLOv8", "OpenCV", "PyTorch", "Gradio"],
    href: "https://huggingface.co/spaces/bobbybalyanaiml/pothole-detection",
  },
];

const education = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    specialization: "Artificial Intelligence and Machine Learning",
    institution: "CT Group of Institutions, Jalandhar",
    affiliation: "I.K. Gujral Punjab Technical University",
    period: "2023 – Expected 2027",
  },
];

const skillGroups = [
  {
    title: "Programming & Databases",
    skills: ["Python", "SQL", "MongoDB", "SQLite"],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
    ],
  },
  {
    title: "Computer Vision & NLP",
    skills: ["OpenCV", "YOLO", "OCR", "NLP", "CNN", "RNN", "LSTM"],
  },
  {
    title: "Data Analytics & Visualization",
    skills: ["Pandas", "NumPy", "Power BI", "Tableau", "Matplotlib"],
  },
  {
    title: "Development & Tools",
    skills: ["Flask", "Git", "GitHub", "REST APIs", "Streamlit", "Gradio"],
  },
];

const pillBase =
  "inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-[#045B96] hover:text-[#045B96] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300";

const sectionCard =
  "scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-950";

function SectionHeading({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#045B96] dark:bg-blue-950/50 dark:text-blue-300">
        <Icon size={19} />
      </div>

      <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
        {title}
      </h2>
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-2">
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={pillBase}
        aria-label="GitHub profile"
      >
        <GithubIcon />
        GitHub
        <ArrowUpRight size={14} />
      </a>

      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={pillBase}
        aria-label="LinkedIn profile"
      >
        <LinkedinIcon />
        LinkedIn
        <ArrowUpRight size={14} />
      </a>

      <a
        href={xUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={pillBase}
        aria-label="X profile"
      >
        <XIcon />
        X
        <ArrowUpRight size={14} />
      </a>
    </div>
  );
}

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.59 1.21 3.22.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.6H4.98V9.1h2.95v9.5ZM6.45 7.8a1.71 1.71 0 1 1 .02-3.42 1.71 1.71 0 0 1-.02 3.42ZM19 18.6h-2.95v-4.62c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.7H9.77V9.1h2.83v1.3h.04c.39-.74 1.36-1.52 2.8-1.52 3 0 3.56 1.97 3.56 4.53v5.19Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.45l7.25-8.28L1.8 2h6.4l4.43 6.76L18.9 2Zm-1.1 18h1.73L7.27 3.88H5.42L17.8 20Z" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white px-4 pb-20 pt-8 text-slate-800 dark:bg-slate-950 dark:text-slate-200 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
        {/* Sidebar — profile image position preserved */}
        <aside className="hidden h-[calc(100vh-6rem)] lg:sticky lg:top-24 lg:block">
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="group relative"
            >
              <div className="absolute -inset-5 rounded-full bg-blue-100/60 blur-2xl transition duration-500 group-hover:bg-blue-200/70 dark:bg-blue-950/40 dark:group-hover:bg-blue-900/50" />

              <div className="relative h-[280px] w-[280px] overflow-hidden rounded-full border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-700 dark:bg-slate-900">
                <Image
                  src="/profile.png"
                  alt="Bobby Balyan"
                  width={300}
                  height={300}
                  priority
                  className="h-full w-full translate-y-2 scale-105 rounded-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-1 text-center"
            >
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Bobby Balyan
              </h1>

              <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                AI/ML Engineer · Data Analyst
              </p>

              <div className="mt-2 flex items-center justify-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <MapPin size={14} />
                Rajasthan, India
              </div>

              {/* Resume button directly below profile details */}
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-red-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
              >
                <FileText size={16} />
                View Resume
                <ArrowUpRight size={14} />
              </a>
            </motion.div>

            <motion.nav
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 hidden w-full lg:block"
              aria-label="About page navigation"
            >
              <div className="space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-[#045B96] dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-blue-300"
                    >
                      <Icon size={17} />
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0 space-y-6">
          {/* Mobile profile */}
          <div className="flex items-center gap-4 lg:hidden">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-slate-200 dark:border-slate-700">
              <Image
                src="/profile.png"
                alt="Bobby Balyan"
                width={100}
                height={100}
                priority
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Bobby Balyan
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                AI/ML Engineer · Data Analyst
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <MapPin size={12} />
                Rajasthan, India
              </p>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-md bg-red-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-800"
              >
                <FileText size={14} />
                View Resume
              </a>
            </div>
          </div>

          {/* Mobile navigation */}
          <nav
            className="flex gap-2 overflow-x-auto pb-1 lg:hidden"
            aria-label="Mobile page navigation"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-[#045B96] hover:text-[#045B96] dark:border-slate-800 dark:text-slate-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Introduction */}
          <motion.section
            id="introduction"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className={`${sectionCard} bg-slate-100 dark:bg-slate-900`}
          >
            <SectionHeading icon={UserRound} title="Introduction" />

            <div className="space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
              <p>
                I’m Bobby Balyan, a Computer Science engineering student
                specializing in Artificial Intelligence and Machine Learning.
                I enjoy building practical systems that combine AI, software
                development, and data-driven problem-solving.
              </p>

              <p>
                My interests include machine learning, computer vision,
                retrieval-augmented generation, and data analytics. I like
                taking an idea from experimentation to a working application
                that people can actually use.
              </p>

              <p>
                I’m continuously improving my technical skills by building
                projects, exploring new tools, and learning how real-world
                systems are designed and deployed.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <a href={`mailto:${email}`} className={pillBase}>
                <Mail size={16} />
                Email
                <ArrowUpRight size={14} />
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={pillBase}
              >
                <FileText size={16} />
                Resume
                <ArrowUpRight size={14} />
              </a>

              <SocialLinks />
            </div>
          </motion.section>

          {/* Experience */}
          <motion.section
            id="experience"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className={`${sectionCard} bg-slate-100 dark:bg-slate-900`}
          >
            <SectionHeading
              icon={BriefcaseBusiness}
              title="Project & Experience"
            />

            <div className="space-y-7">
              {experiences.map((experience, index) => (
                <div
                  key={experience.company}
                  className={
                    index !== experiences.length - 1
                      ? "border-b border-slate-100 pb-7 dark:border-slate-800"
                      : ""
                  }
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {experience.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#045B96] dark:text-blue-300">
                        {experience.company}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {experience.organization} · {experience.location}
                      </p>
                    </div>

                    <span className="w-fit shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                      {experience.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {experience.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {experience.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
              <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">
                Selected Projects
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">
                {projects.map((project) => (
                  <article
                    key={project.title}
                    className="flex h-full flex-col rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 dark:border-slate-800 dark:hover:border-blue-900"
                  >
                    <h4 className="text-sm font-semibold leading-6 text-slate-900 dark:text-white">
                      {project.title}
                    </h4>

                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded bg-slate-100 px-2 py-1 text-[11px] text-slate-600 dark:bg-slate-900 dark:text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-[#045B96] hover:underline dark:text-blue-300"
                    >
                      View project
                      <ArrowUpRight size={14} />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Education */}
          <motion.section
            id="education"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className={`${sectionCard} bg-slate-100 dark:bg-slate-900`}
          >
            <SectionHeading icon={GraduationCap} title="Education" />

            <div className="space-y-5">
              {education.map((item) => (
                <div key={item.degree}>
                  <h3 className="font-semibold leading-6 text-slate-900 dark:text-white">
                    {item.degree}
                  </h3>

                  <p className="mt-1 text-sm text-[#045B96] dark:text-blue-300">
                    {item.specialization}
                  </p>

                  <p className="mt-3 text-sm text-slate-700 dark:text-slate-200">
                    {item.institution}
                  </p>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {item.affiliation}
                  </p>

                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {item.period}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Technical Skills */}
          <motion.section
            id="skills"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className={`${sectionCard} bg-slate-100 dark:bg-slate-900`}
          >
            <SectionHeading icon={Code2} title="Technical Skills" />

            <div className="space-y-5">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {group.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Contact */}
          <motion.section
            id="contact"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className={`${sectionCard} bg-slate-100 dark:bg-slate-900`}
          >
            <SectionHeading icon={Mail} title="Contact Details" />

            <p className="mb-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Have a project idea, collaboration opportunity, or a question?
              Feel free to reach out.
            </p>

            <div className="flex flex-wrap gap-2">
              <a href={`mailto:${email}`} className={pillBase}>
                <Mail size={16} />
                Email
                <ArrowUpRight size={14} />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={pillBase}
              >
                <MessageCircle size={16} />
                WhatsApp
                <ArrowUpRight size={14} />
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={pillBase}
              >
                <FileText size={16} />
                View Resume
                <ArrowUpRight size={14} />
              </a>

              <SocialLinks />
            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Email address
              </p>
              <a
                href={`mailto:${email}`}
                className="mt-1 inline-block break-all text-sm font-medium text-slate-800 hover:text-[#045B96] dark:text-slate-200 dark:hover:text-blue-300"
              >
                {email}
              </a>
            </div>
          </motion.section>

          <footer className="pb-4 pt-2 text-center text-xs text-slate-400 dark:text-slate-500">
            <p>Designed and built by Bobby Balyan.</p>
          </footer>
        </div>
      </div>
    </main>
  );
}