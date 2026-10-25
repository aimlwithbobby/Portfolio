"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { skillGroups } from "@/lib/data";

export function SkillsGrid() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {skillGroups.map((group, index) => {
        const Icon = group.icon;

        return (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: (index % 3) * 0.07,
            }}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#4188F6]/50 hover:shadow-[0_12px_32px_rgba(15,23,42,0.07)] dark:border-white/10 dark:bg-slate-900/60 dark:hover:border-blue-400/40 dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.18)] sm:p-6"
          >
            {/* Subtle top accent */}
            <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#4188F6] transition-transform duration-300 group-hover:scale-x-100" />

            {/* Card heading */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#4188F6]/20 bg-[#4188F6]/10 text-[#045b96] transition-colors duration-300 group-hover:bg-[#4188F6]/15 dark:text-blue-300">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>

                <h2 className="text-base font-semibold leading-snug tracking-tight text-slate-900 dark:text-slate-100 sm:text-lg">
                  {group.title}
                </h2>
              </div>

              <ArrowUpRight
                size={17}
                className="mt-1 shrink-0 text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4188F6]"
              />
            </div>

            {/* Divider */}
            <div className="my-5 h-px bg-slate-100 dark:bg-white/[0.07]" />

            {/* Skill tags */}
            <div className="flex flex-wrap content-start gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-[13px] leading-5 text-slate-600 transition-colors duration-200 hover:border-[#4188F6]/35 hover:bg-[#4188F6]/5 hover:text-[#045b96] dark:border-white/[0.09] dark:bg-white/[0.035] dark:text-slate-300 dark:hover:border-blue-400/30 dark:hover:text-blue-300"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Bottom label */}
            <div className="mt-auto flex items-center gap-2 pt-6 text-xs font-medium uppercase tracking-[0.13em] text-slate-400 dark:text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4188F6]" />
              Technical toolkit
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}