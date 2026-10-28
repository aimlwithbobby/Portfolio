"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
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
const linkedinUrl = "https://www.linkedin.com/in/bobbybalyan";
const xUrl = "https://x.com/_bobbybalyan";
const whatsappUrl = "https://wa.me/919256792631";

const navigation: {
  label: string;
  href: string;
  icon: React.ElementType;
}[] = [];

const experiences = [
  {
    role: "Data Analytics with AI Intern",
    company: "IBM SkillsBuild",
    organization: "AICTE · BharatCares",
    location: "Virtual",
    period: "Aug – Sep 2026",
    description:
      "Industry-focused program covering data analytics and AI, including data preparation, exploratory analysis, and customer churn analysis.",
    tags: ["Data Analytics", "Python", "AI", "Customer Churn"],
  },
  {
    role: "AI/ML Intern",
    company: "Pantech Prolabs India",
    organization: "Pantech.AI",
    location: "Remote",
    period: "Jun – Sep 2025",
    description:
      "Three-month internship covering AI, machine learning, deep learning, computer vision, and data science through practical project work.",
    tags: ["Python", "Machine Learning", "Deep Learning", "Computer Vision"],
  },
  {
    role: "AI/ML Trainee",
    company: "Newus.ai",
    organization: "Training Program",
    location: "On-site",
    period: "Jul – Aug 2025",
    description:
      "Practical training program focused on building AI/ML knowledge and applying it to project-based tasks.",
    tags: ["AI/ML", "Python", "Project-Based Learning"],
  },
];

const projects = [
  {
    title: "LocalRAG — Local AI Knowledge Assistant",
    description:
      "A locally running RAG system that searches personal documents and answers with citations.",
    stack: ["Python", "Flask", "Ollama", "ChromaDB", "BM25"],
    href: "https://github.com/aimlwithbobbybalyan/Local-RAG-system",
  },
  {
    title: "Real-Time Pothole Detection System",
    description:
      "A YOLOv8 computer vision app that detects potholes from images, videos, and webcam input.",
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

// Larger tap targets and text on mobile, compact from `sm` up.
const pillBase =
  "inline-flex items-center gap-1.5 border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-[#045B96] hover:text-[#045B96] sm:px-2.5 sm:py-1.5 sm:text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300";

const card =
  "scroll-mt-24 border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 sm:p-4";

const chip =
  "border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-600 sm:py-0.5 sm:text-[11px] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300";

function SectionHeading({
  icon: Icon,
  title,
}: {
  icon: React.ElementType;
  title: string;
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon size={16} className="text-[#045B96] dark:text-blue-300" />
      <h2 className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
        {title}
      </h2>
      <div className="ml-2 h-px flex-1 bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

function SocialLinks() {
  return (
    <>
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={pillBase}
        aria-label="GitHub profile"
      >
        <GithubIcon />
        GitHub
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
      </a>

      <a
        href={xUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={pillBase}
        aria-label="X profile"
      >
        <XIcon />X
      </a>
    </>
  );
}

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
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
      width="14"
      height="14"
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
      width="13"
      height="13"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.45l7.25-8.28L1.8 2h6.4l4.43 6.76L18.9 2Zm-1.1 18h1.73L7.27 3.88H5.42L17.8 20Z" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white px-4 pb-16 pt-6 font-['Archivo',sans-serif] text-slate-800 dark:bg-slate-950 dark:text-slate-200 sm:px-6 sm:pb-20 sm:pt-8 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
        {/* Sidebar — unchanged */}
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
                  src="/profile4.png"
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
        <div className="min-w-0 space-y-4 lg:space-y-3">
          {/* Mobile profile */}
          <div className="flex flex-col items-center px-2 pb-2 text-center lg:hidden">
            <div className="relative h-36 w-36 overflow-hidden rounded-full border border-slate-200 bg-slate-100 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <Image
                src="/profile4.png"
                alt="Bobby Balyan"
                width={300}
                height={300}
                priority
                sizes="144px"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Bobby Balyan
            </h1>
            <p className="mt-1 text-base font-medium text-slate-600 dark:text-slate-300">
              AI/ML Engineer · Data Analyst
            </p>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <MapPin size={14} />
              Rajasthan, India
            </p>

            <div className="mt-4 grid w-full max-w-sm grid-cols-2 gap-2">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-red-700 text-sm font-semibold text-white transition hover:bg-red-800"
              >
                <FileText size={16} />
                Resume
              </a>
              <a
                href={`mailto:${email}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 text-sm font-semibold text-slate-800 transition hover:border-[#045B96] hover:text-[#045B96] dark:border-slate-700 dark:text-slate-200"
              >
                <Mail size={16} />
                Email
              </a>
            </div>
          </div>

          {/* Mobile navigation */}
          {navigation.length > 0 && (
            <nav
              className="flex gap-2 overflow-x-auto pb-1 lg:hidden"
              aria-label="Mobile page navigation"
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="shrink-0 border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-[#045B96] hover:text-[#045B96] dark:border-slate-800 dark:text-slate-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {/* Introduction */}
          <motion.section
            id="introduction"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={card}
          >
            <SectionHeading icon={UserRound} title="About" />

            <div className="space-y-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300">
              <p>
                I’m Bobby Balyan, a Computer Science engineering student
                specializing in Artificial Intelligence and Machine Learning. I
                enjoy building practical systems that combine AI, software
                development, and data-driven problem-solving.
              </p>

              <p>
                My interests include machine learning, computer vision,
                retrieval-augmented generation, and data analytics. I like
                taking an idea from experimentation to a working application
                that people can actually use, and I’m continuously improving by
                building projects and exploring new tools.
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {/* Email and Resume already appear in the mobile header */}
              <a
                href={`mailto:${email}`}
                className={`${pillBase} hidden sm:inline-flex`}
              >
                <Mail size={14} />
                Email
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pillBase} hidden sm:inline-flex`}
              >
                <FileText size={14} />
                Resume
              </a>

              <SocialLinks />
            </div>
          </motion.section>

          {/* Experience */}
          <motion.section
            id="experience"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4 }}
            className={card}
          >
            <SectionHeading icon={BriefcaseBusiness} title="Experience" />

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {experiences.map((experience) => (
                <div
                  key={experience.company}
                  className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4 sm:py-2.5"
                >
                  <p className="mb-0.5 text-xs font-medium text-[#045B96] sm:mb-0 sm:pt-0.5 dark:text-blue-300">
                    {experience.period}
                  </p>

                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {experience.role}
                      <span className="font-normal text-slate-500 dark:text-slate-400">
                        {" "}
                        · {experience.company}
                      </span>
                    </h3>

                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {experience.organization} · {experience.location}
                    </p>

                    <p className="mt-1 text-sm leading-6 text-slate-600 sm:text-[13px] sm:leading-5 dark:text-slate-300">
                      {experience.description}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-1.5">
                      {experience.tags.map((tag) => (
                        <span key={tag} className={chip}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Projects */}
          <motion.section
            id="projects"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4 }}
            className={card}
          >
            <SectionHeading icon={Code2} title="Selected Projects" />

            <div className="grid gap-3 sm:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="flex h-full flex-col border border-slate-200 bg-white p-3.5 transition hover:border-blue-300 sm:p-3 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-blue-900"
                >
                  <h3 className="text-sm font-semibold leading-5 text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-1 flex-1 text-sm leading-6 text-slate-600 sm:text-[13px] sm:leading-5 dark:text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span key={item} className={chip}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-fit items-center gap-1 py-1 text-sm font-medium text-[#045B96] hover:underline sm:mt-2.5 sm:py-0 sm:text-xs dark:text-blue-300"
                  >
                    View project
                    <ArrowUpRight size={13} />
                  </a>
                </article>
              ))}
            </div>
          </motion.section>

          {/* Education */}
          <motion.section
            id="education"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4 }}
            className={card}
          >
            <SectionHeading icon={GraduationCap} title="Education" />

            {education.map((item) => (
              <div
                key={item.degree}
                className="grid gap-1 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4"
              >
                <p className="mb-0.5 text-xs font-medium text-[#045B96] sm:mb-0 sm:pt-0.5 dark:text-blue-300">
                  {item.period}
                </p>

                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {item.degree}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#045B96] sm:text-[13px] dark:text-blue-300">
                    {item.specialization}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {item.institution} · {item.affiliation}
                  </p>
                </div>
              </div>
            ))}
          </motion.section>

          {/* Technical Skills */}
          <motion.section
            id="skills"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4 }}
            className={card}
          >
            <SectionHeading icon={Code2} title="Technical Skills" />

            <div className="space-y-3 sm:space-y-2">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="grid gap-1.5 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-4"
                >
                  <h3 className="text-sm font-semibold text-slate-800 sm:pt-0.5 sm:text-xs dark:text-slate-200">
                    {group.title}
                  </h3>

                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span key={skill} className={chip}>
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
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4 }}
            className={card}
          >
            <SectionHeading icon={Mail} title="Contact" />

            <p className="mb-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Have a project idea, collaboration opportunity, or a question?
              Feel free to reach out at{" "}
              <a
                href={`mailto:${email}`}
                className="break-all font-medium text-slate-800 hover:text-[#045B96] dark:text-slate-200 dark:hover:text-blue-300"
              >
                {email}
              </a>
              .
            </p>

            <div className="flex flex-wrap gap-2">
              <a href={`mailto:${email}`} className={pillBase}>
                <Mail size={14} />
                Email
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={pillBase}
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={pillBase}
              >
                <FileText size={14} />
                Resume
              </a>

              <SocialLinks />
            </div>
          </motion.section>
        </div>
      </div>
    </main>
  );
}