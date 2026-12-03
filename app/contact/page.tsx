"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";

const email = "bobbybalyanaiml@gmail.com";
const whatsappUrl = "https://wa.me/919256792631";

function handleSubmit(event: FormEvent<HTMLFormElement>, setSent: (sent: boolean) => void) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get("name") ?? "");
  const senderEmail = String(data.get("email") ?? "");
  const subject = String(data.get("subject") ?? "Portfolio contact");
  const message = String(data.get("message") ?? "");
  const body = [`Name: ${name}`, `Email: ${senderEmail}`, "", message].join("\n");

  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  setSent(true);
  form.reset();
}

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="min-h-screen bg-[#090b0f] px-5 pb-24 pt-16 text-neutral-100 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-5xl">
        <header className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
            Contact / Let&apos;s connect
          </p>
          <h1 className="mt-5 text-5xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-6xl">
            Have a good problem?
            <span className="block text-neutral-500">Let&apos;s work on it.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-neutral-400">
            I&apos;m open to AI/ML opportunities, practical collaborations, and
            conversations about building useful technology.
          </p>
        </header>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
              Direct contact
            </p>

            <a
              href={`mailto:${email}`}
              className="mt-5 flex items-center gap-4 rounded-2xl border border-white/[0.08] p-4 transition-colors hover:border-blue-300/30 hover:bg-white/[0.025]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-300/10 text-blue-200">
                <Mail size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-neutral-500">Email</span>
                <span className="mt-1 block break-all text-sm text-neutral-200">
                  {email}
                </span>
              </span>
              <ArrowUpRight size={16} className="shrink-0 text-neutral-500" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center gap-4 rounded-2xl border border-white/[0.08] p-4 transition-colors hover:border-emerald-300/30 hover:bg-white/[0.025]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-300/10 text-emerald-200">
                <MessageCircle size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-neutral-500">WhatsApp</span>
                <span className="mt-1 block text-sm text-neutral-200">
                  Send a message
                </span>
              </span>
              <ArrowUpRight size={16} className="shrink-0 text-neutral-500" />
            </a>

            <div className="mt-7 border-t border-white/[0.08] pt-5">
              <p className="text-xs text-neutral-500">Find me online</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href="https://github.com/aimlwithbobby"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-xs text-neutral-400 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Github size={14} /> GitHub <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://www.linkedin.com/in/bobbybalyan"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-xs text-neutral-400 transition-colors hover:border-white/25 hover:text-white"
                >
                  <Linkedin size={14} /> LinkedIn <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          </aside>

          <section className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-7">
            <div className="mb-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                Or send a note
              </p>
              <h2 className="mt-2 text-xl font-medium text-neutral-100">
                Tell me what you&apos;re thinking.
              </h2>
            </div>

            <form
              onSubmit={(event) => handleSubmit(event, setSent)}
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs text-neutral-400"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Name"
                    required
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-blue-300/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs text-neutral-400"
                  >
                    Your email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-blue-300/50"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-xs text-neutral-400"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  required
                  className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-blue-300/50"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs text-neutral-400"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Share a little context..."
                  required
                  className="w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-blue-300/50"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-5 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-white"
              >
                <Send size={15} />
                Prepare email
                <ArrowUpRight size={15} />
              </button>

              {sent && (
                <p
                  role="status"
                  className="flex items-start gap-2 text-sm leading-6 text-emerald-300"
                >
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                  Your email app should open with this message ready to send.
                </p>
              )}
            </form>
          </section>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-neutral-500 transition-colors hover:bg-white/[0.04] hover:text-neutral-200"
          >
            Back to home <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
