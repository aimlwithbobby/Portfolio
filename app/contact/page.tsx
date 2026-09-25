import { Github, Linkedin, Mail } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export default function ContactPage() {
  return (
    <main className="section-padding px-4 sm:px-6">
      <div className="container max-w-6xl">
        <div className="card-surface overflow-hidden p-8 sm:p-12">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something meaningful together."
            description="I’m always interested in thoughtful conversations, project ideas, and opportunities to create useful digital products."
          />

          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <a
              href="mailto:your@email.com"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" /> bobbybalyanaiml@email.com
            </a>

            <div className="flex items-center gap-3">
              <a href="#" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition hover:shadow-soft"><Github className="h-4 w-4" /></a>
              <a href="#" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition hover:shadow-soft"><Linkedin className="h-4 w-4" /></a>
              <a href="mailto:bobbybalyanaiml@email.com" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card transition hover:shadow-soft"><Mail className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
