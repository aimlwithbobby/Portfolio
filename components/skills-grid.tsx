"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";

export function SkillsGrid() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {skillGroups.map((group, index) => {
        const Icon = group.icon;
        return (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.06 }}
            className="card-surface p-6"
          >
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-muted">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-semibold">{group.title}</h2>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-full bg-muted px-3 py-2 text-sm text-muted-foreground">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
