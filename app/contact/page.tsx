
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

const EMAIL = "YOUR_EMAIL_HERE";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "");
    const senderEmail = String(data.get("email") || "");
    const subject = String(data.get("subject") || "Portfolio contact");
    const message = String(data.get("message") || "");

    const body = [
      `Name: ${name}`,
      `Email: ${senderEmail}`,
      "",
      message,
    ].join("\n");

    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSent(true);
    form.reset();
  }

  return (
    <main className="min-h-screen w-full px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-10">
      <div className="mx-auto w-full max-w-[1100px]">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14 text-center"
        >
          <span className="fx-label">Get in touch</span>

          <h1 className="mt-3 font-['Archivo',sans-serif] text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-white">Bobby</span>{" "}
            <span className="text-black dark:text-white">Balyan</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-neutral-500 dark:text-neutral-400 sm:text-base">
            Have an idea, a project, or an opportunity to discuss?
            I&apos;d be glad to hear from you.
          </p>

          <div className="mx-auto mt-6 h-px w-[120px] bg-gradient-to-r from-transparent via-[#4188F6] to-transparent" />
        </motion.header>

        {/* Contact layout */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
          {/* Left side */}
          <motion.aside
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#4188F6]">
              Contact details
            </span>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-3xl">
              Let&apos;s build something meaningful.
            </h2>

            <p className="mt-4 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
              I&apos;m interested in AI/ML, full-stack development,
              creative ideas, and collaborations that turn concepts
              into useful products.
            </p>

            {/* Email */}
            <a
              href={`mailto:${EMAIL}`}
              className="group mt-8 flex items-center gap-4 border-b border-black/10 py-5 dark:border-white/10"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-black/10 dark:border-white/10">
                <Mail size={19} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-xs text-neutral-500">
                  Email me
                </span>
                <span className="mt-1 block break-all text-sm font-medium text-neutral-900 dark:text-white">
                  {EMAIL === "YOUR_EMAIL_HERE"
                    ? "Add your email address"
                    : EMAIL}
                </span>
              </span>

              <ArrowUpRight
                size={17}
                className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            {/* Social links */}
            <div className="mt-8">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-neutral-500">
                Find me online
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/aimlwithbobbybalyan"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-black/10 px-4 py-3 text-sm transition-colors hover:border-[#4188F6] hover:text-[#4188F6] dark:border-white/10"
                >
                  <Github size={17} />
                  GitHub
                  <ArrowUpRight size={14} />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-black/10 px-4 py-3 text-sm transition-colors hover:border-[#4188F6] hover:text-[#4188F6] dark:border-white/10"
                >
                  <Linkedin size={17} />
                  LinkedIn
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.aside>

          {/* Right side: form */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#111111] sm:p-8"
          >
            <div className="mb-7">
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#4188F6]">
                Send a message
              </span>
              <h2 className="mt-2 text-xl font-semibold text-neutral-900 dark:text-white">
                Tell me what&apos;s on your mind.
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm text-neutral-700 dark:text-neutral-300"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    required
                    className="w-full rounded-lg border border-black/10 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-[#4188F6] dark:border-white/10 dark:text-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm text-neutral-700 dark:text-neutral-300"
                  >
                    Your email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-black/10 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-[#4188F6] dark:border-white/10 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm text-neutral-700 dark:text-neutral-300"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  required
                  className="w-full rounded-lg border border-black/10 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-[#4188F6] dark:border-white/10 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm text-neutral-700 dark:text-neutral-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-y rounded-lg border border-black/10 bg-transparent px-4 py-3 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-[#4188F6] dark:border-white/10 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4188F6] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#3075e3] sm:w-auto"
              >
                <Send size={16} />
                Send message
                <ArrowUpRight size={16} />
              </button>

              {sent && (
                <p
                  role="status"
                  className="flex items-center gap-2 text-sm text-green-600"
                >
                  <CheckCircle2 size={16} />
                  Your email app should open with your message prepared.
                  Send it there to complete delivery.
                </p>
              )}
            </form>
          </motion.section>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-black/10 pt-6 text-center dark:border-white/10">
          <p className="text-xs text-neutral-500">
            Thanks for stopping by. I look forward to hearing from you.
          </p>
          <Link
            href="/"
            className="mt-3 inline-flex items-center gap-1 text-sm text-neutral-600 transition-colors hover:text-[#4188F6] dark:text-neutral-400"
          >
            Back to home
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
