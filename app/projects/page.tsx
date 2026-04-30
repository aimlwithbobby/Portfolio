"use client";

import { motion } from "framer-motion";
import { ProjectGrid } from "@/components/project-grid";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen px-4 pt-6 pb-24 text-black dark:text-slate-100 sm:px-6">
      <div className="mx-auto max-w-[1000px]">
        {/* Heading */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-1 text-center"
        >
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Projects
          </h1>

          <p className="mx-auto mt-2 max-w-[760px] text-sm leading-6 text-black dark:text-slate-300">
            This page is where I share the projects I build, improve, and
            experiment with. Each project represents a problem I tried to solve,
            an idea I explored, or something I wanted to understand better. I
            focus on building simple, practical, and useful solutions.
          </p>
        </motion.header>

        {/* Projects */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: "easeOut" }}
        >
          <ProjectGrid showFilters columns={3} />
        </motion.section>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <h3 className="text-sm font-semibold text-neutral-500 dark:text-slate-400">
            More projects coming soon
          </h3>
        </motion.div>
      </div>
    </main>
  );
}