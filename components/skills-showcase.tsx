"use client";

import { motion } from "framer-motion";
import { Code2, BrainCircuit, Database, Server } from "lucide-react";

const skillCards = [
  {
    title: "Programming Languages",
    icon: Code2,
    color: "cyan",
    skills: [
      { name: "Python", level: 95 },
      { name: "JavaScript", level: 85 },
      { name: "C/C++", level: 75 },
      { name: "SQL", level: 80 },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    color: "sky",
    skills: [
      { name: "Machine Learning", level: 90 },
      { name: "OpenCV", level: 85 },
      { name: "NumPy", level: 92 },
      { name: "Pandas", level: 88 },
    ],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    color: "teal",
    skills: [
      { name: "FastAPI", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "Node.js", level: 75 },
      { name: "Auth Systems", level: 70 },
    ],
  },
  {
    title: "Data & Analytics",
    icon: Database,
    color: "emerald",
    skills: [
      { name: "Data Analysis", level: 90 },
      { name: "Matplotlib", level: 85 },
      { name: "Visualization", level: 88 },
      { name: "Cleaning", level: 92 },
    ],
  },
];

export function SkillsShowcase() {
  return (
    <section className="section-padding px-4 sm:px-6">
      <div className="container max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">
          Skills
          </p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Tools, technologies, and strengths I use.
          </h2>
          <p className="mt-4 text-muted-foreground">
            A breakdown of my technical skills across programming, AI, backend,
            and data systems.
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {skillCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="group rounded-3xl border border-cyan-400/20 bg-gradient-to-b from-cyan-400/5 via-background/90 to-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(34,211,238,0.12)]"
              >
                {/* ICON */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                    <Icon className="h-6 w-6 text-cyan-400" />
                  </div>
                </div>

                {/* TITLE */}
                <h3 className="mt-6 text-xl font-semibold text-cyan-400">
                  {card.title}
                </h3>

                {/* SKILLS */}
                <div className="mt-6 space-y-4">
                  {card.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm">
                        <span>{skill.name}</span>
                        <span className="text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>

                      {/* BAR */}
                      <div className="mt-2 h-2 w-full rounded-full bg-muted">
                        <div
                          className="h-2 rounded-full bg-cyan-400 transition-all duration-700"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-6">
                  <button className="w-full rounded-full border border-cyan-400/30 bg-cyan-400/10 py-2 text-sm text-cyan-400 transition hover:bg-cyan-400/20">
                    Explore Skills
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}