"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, GraduationCap } from "lucide-react";

const resumeUrl =
  "https://drive.google.com/file/d/1Lg46jZ9nSFIbWJE5h0HwLz_D8VUG8pRL/view?usp=sharing";

const projects = [
  {
    title: "EV Charging Infrastructure Demand Analysis",
    slug: "ev-charging-demand-analysis",
    description:
      "Analyzed 14,120+ EV infrastructure records to explore charging demand, adoption trends, station availability, and infrastructure gaps. Built geographic and time-based insights with SQL views and interactive dashboards.",
    stack: ["Python", "Pandas", "SQL", "MySQL", "Streamlit", "Plotly", "Power BI"],
    image: "/ev/Trends-Analysis.png",
  },
  {
    title: "Collazon — CT Group Student Marketplace",
    slug: "collazon",
    description:
      "Developed a campus marketplace for buying, selling, renting, and exchanging products, with authentication, listing workflows, and an admin analytics panel for user and listing activity.",
    stack: ["Next.js", "TypeScript", "FastAPI", "Supabase", "PostgreSQL"],
    image: "/collazon-logo.png",
    demo: "https://collazon.tech/",
  },
  {
    title: "Fake Job Detection & Hiring Market Analysis",
    slug: "fake-job-detection",
    description:
      "Analyzed 17,880+ job postings and built an explainable fraud-risk classifier using TF-IDF, Logistic Regression, Random Forest, SMOTE, and SHAP, alongside six MySQL analytical views and an interactive dashboard.",
    stack: ["Python", "Pandas", "SQL", "MySQL", "Scikit-learn", "SHAP", "Streamlit", "Plotly"],
    image: "/EDA-Dashboards.png",
  },
];

const experience = [
  {
    role: "Data Analytics with AI Intern",
    organization: "IBM SkillsBuild · AICTE · BharatCares",
    period: "Aug – Sep 2026",
    description:
      "Worked through data preparation, exploratory analysis, visualization, and AI-based problem-solving, including customer churn analysis.",
    mode: "Virtual",
  },
  {
    role: "AI/ML Intern",
    organization: "Pantech Prolabs India · Pantech.AI",
    period: "Jun – Sep 2025",
    description:
      "Completed a remote internship applying Python across machine learning, deep learning, computer vision, and data science projects.",
    mode: "Remote",
  },
];
const skillGroups = [
  { label: "Programming & databases", items: "Python, SQL, R, C++, JavaScript · MySQL, PostgreSQL, MongoDB, Supabase · SQL queries, joins, subqueries, analytical views" },
  { label: "Analytics & BI", items: "Pandas, NumPy, Matplotlib, Seaborn, Plotly · Power BI, Tableau, Excel, Streamlit · EDA, data cleaning, statistical analysis, feature engineering, dashboards, KPI reporting" },
  { label: "Machine learning", items: "Scikit-learn · Regression, classification, clustering, model evaluation · TF-IDF, Random Forest, Logistic Regression, SHAP" },
  { label: "Development & tools", items: "Jupyter Notebook, Git, GitHub, VS Code, Postman, FastAPI, Flask, REST APIs, Docker, Linux" },
];

function SectionHeading({
  index,
  eyebrow,
  title,
}: {
  index: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4 }}
      className="mb-5 flex items-end justify-between gap-4 border-b border-black/10 pb-3 sm:mb-6"
    >
      <div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#bd4824]">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-black sm:text-3xl">{title}</h2>
      </div>
      <span className="pb-1 font-mono text-xs text-black/35">{index}</span>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf8f3] px-5 pb-16 pt-8 text-[#171717] sm:px-8 sm:pb-20 sm:pt-12">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-28 h-96 w-96 rounded-full bg-[#f15a2a]/[0.07] blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center justify-between gap-4 sm:mb-11"
        >
          <div>
            <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#bd4824] sm:text-xs">
              <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2.2, repeat: Infinity }} className="h-2 w-2 rounded-full bg-[#ef5b2a]" />
              About / Profile
            </p>
            <p className="mt-2 text-sm text-black/55 sm:text-base">Profile &amp; selected work</p>
          </div>
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#171717] px-3.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c44720] sm:h-11 sm:px-5 sm:text-sm">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Download Resume</span>
            <span className="sm:hidden">Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 20, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="group grid overflow-hidden border border-black/10 bg-white shadow-[0_12px_40px_rgba(35,28,20,0.05)] md:grid-cols-[250px_minmax(0,1fr)] lg:grid-cols-[300px_minmax(0,1fr)]"
        >
          <div className="relative min-h-[260px] overflow-hidden bg-[#eeeae3] md:min-h-full">
            <Image src="/profile4.png" alt="Bobby" fill sizes="(max-width: 768px) 100vw, 300px" priority className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]" />
            <span className="absolute bottom-3 left-3 bg-[#fffdf9]/90 px-3 py-1.5 text-xs font-medium text-black backdrop-blur">Bobby · Rajasthan, India</span>
          </div>
          <div className="relative p-5 sm:p-7 lg:p-9">
            <div className="absolute right-0 top-0 h-1 w-20 bg-[#f15a2a] sm:w-28" />
            <p className="inline-flex items-center gap-2 border border-[#e9c7b7] bg-[#fff5ef] px-3 py-1.5 text-xs font-medium text-[#a83d1d] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#e85b2a]" />
              Seeking a Data Analytics Internship
            </p>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-black/70 sm:text-base sm:leading-8">Final-year B.Tech. student specializing in Artificial Intelligence and Machine Learning, currently seeking a Data Analyst Internship. Hands-on experience in data analysis, SQL querying, data visualization, and dashboard development using Python, MySQL, Power BI, and Streamlit. Interested in analyzing raw data, identifying trends, and generating meaningful business insights.</p>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-black/70 sm:text-base sm:leading-8">My project work has included analyzing more than 17,880 job postings to study hiring patterns and assess fraud risk, as well as exploring over 14,120 EV infrastructure records to identify demand trends and charging gaps. I enjoy translating this kind of analysis into clear dashboards and practical findings.</p>
          </div>
        </motion.section>

        <section className="mt-12 sm:mt-16">
          <SectionHeading index="01" eyebrow="Experience" title="Relevant experience" />
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }} className="grid gap-3 md:grid-cols-2">
            {experience.map((item) => (
              <motion.article key={item.organization} variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }} whileHover={{ y: -4 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="group relative overflow-hidden border border-black/10 bg-white p-5 transition-shadow hover:shadow-[0_12px_28px_rgba(25,20,15,0.08)] sm:p-6">
                <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.2 }} className="absolute inset-x-0 top-0 h-[3px] origin-left bg-[#f15a2a]" />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-black sm:text-lg">{item.role}</h3>
                    <p className="mt-1 text-sm text-black/60">{item.organization}</p>
                  </div>
                  <span className="shrink-0 border-l-2 border-[#f15a2a] pl-2.5 text-right text-xs leading-5 text-black/55">{item.period}<br />{item.mode}</span>
                </div>
                <p className="mt-4 border-t border-black/10 pt-3 text-sm leading-6 text-black/65">{item.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>
        <section className="mt-12 sm:mt-16">
          <SectionHeading index="02" eyebrow="Selected work" title="Recent projects" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 22, rotateX: 2 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group flex min-w-0 flex-col overflow-hidden border border-black/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(25,20,15,0.09)]"
              >
                <Link href={`/projects/${project.slug}`} aria-label={`Open ${project.title} case file`} className="relative block aspect-[16/9] overflow-hidden bg-[#eeeae3]">
                  <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.045]" />
                  <span className="absolute left-3 top-3 bg-[#fffdf9]/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#a83d1d] backdrop-blur">Project 0{index + 1}</span>
                </Link>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="text-base font-semibold leading-snug tracking-tight text-black sm:text-lg">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-black/65">{project.description}</p>
                  <p className="mt-4 border-t border-black/10 pt-3 text-xs leading-5 text-black/55">{project.stack.join(" · ")}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-black transition-colors hover:text-[#bd4824]">View case file <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="text-xs font-medium text-[#075c91] hover:underline">Live site</a>}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <div className="mt-12 space-y-12 border-t border-black/10 pt-8 sm:mt-16 sm:space-y-14 sm:pt-10">
          <motion.section initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }}>
            <SectionHeading index="03" eyebrow="Education" title="Education" />
            <div className="border border-black/10 bg-white p-5 sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#e9c7b7] bg-[#fff5ef] text-[#bd4824]">
                    <GraduationCap className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.12em] text-black/45">Bachelor of Technology</p>
                    <h3 className="mt-1 text-lg font-semibold leading-snug text-black sm:text-xl">Artificial Intelligence &amp; Machine Learning</h3>
                    <p className="mt-2 text-sm font-medium text-black/75">CT Institute of Engineering, Management &amp; Technology</p>
                    <p className="mt-1 text-sm leading-6 text-black/55">I.K. Gujral Punjab Technical University, Kapurthala · Jalandhar, Punjab</p>
                  </div>
                </div>
                <div className="shrink-0 border-l-2 border-[#f15a2a] py-1 pl-3 sm:ml-5 sm:text-right">
                  <p className="text-xs uppercase tracking-[0.1em] text-black/45">Study period</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-black">2023–2027</p>
                </div>
              </div>
              <div className="mt-5 border-t border-black/10 pt-4 sm:ml-16">
                <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#bd4824]">Relevant coursework</h4>
                <p className="mt-2 text-sm leading-6 text-black/65">DBMS, Big Data Analytics, Statistics, Machine Learning, Data Structures &amp; Algorithms, and Data Processing.</p>
              </div>
            </div>
          </motion.section><motion.section initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay: 0.05 }}>
            <SectionHeading index="04" eyebrow="Toolkit" title="Skills &amp; tools" />
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.16 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }} className="grid gap-3 md:grid-cols-2">
              {skillGroups.map((group, index) => (
                <motion.article key={group.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -3 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay: index * 0.05 }} className="group relative overflow-hidden border border-black/10 bg-white p-5 transition-colors hover:bg-[#fffaf5] sm:p-6">
                  <span className="absolute bottom-0 left-0 top-0 w-[3px] origin-top scale-y-0 bg-[#f15a2a] transition-transform duration-300 group-hover:scale-y-100" />
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#bd4824]">0{index + 1}</span>
                    <h3 className="text-base font-semibold text-black">{group.label}</h3>
                  </div>
                  <p className="mt-3 pl-7 text-sm leading-7 text-black/65">{group.items}</p>
                </motion.article>
              ))}
            </motion.div>
          </motion.section>
        </div>
      </div>
    </main>
  );
}
