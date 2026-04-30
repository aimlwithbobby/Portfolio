"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { notes } from "@/lib/data";

export function NotesList() {
  return (
    <div className="mt-12 space-y-4">
      {notes.map((note, index) => {
        const Icon = note.icon;
        return (
          <motion.a
            key={note.title}
            href="#"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: index * 0.07 }}
            whileHover={{ y: -4 }}
            className="card-surface flex flex-col gap-5 p-6 transition sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div className="flex items-start gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold tracking-tight">{note.title}</h2>
                <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">{note.description}</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
              Read note <ArrowRight className="h-4 w-4" />
            </div>
          </motion.a>
        );
      })}
    </div>
  );
}
