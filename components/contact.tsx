"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import {
  SiGithub,
  SiGmail,
  SiWhatsapp,
} from "@icons-pack/react-simple-icons";

function LinkedInLogo() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="#0A66C2"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
const email = "bobbybalyanaiml@gmail.com";
const resume =
  "https://drive.google.com/file/d/1Lg46jZ9nSFIbWJE5h0HwLz_D8VUG8pRL/view?usp=sharing";

const contactLinks = [
  {
    label: "GitHub",
    detail: "Projects and source code",
    href: "https://github.com/aimlwithbobby",
    icon: <SiGithub size={18} color="default" title="GitHub" />,
  },
  {
    label: "LinkedIn",
    detail: "Professional profile",
    href: "https://www.linkedin.com/in/bobbybalyan",
    icon: <LinkedInLogo />,
  },
  {
    label: "WhatsApp",
    detail: "Message me directly",
    href: "https://wa.me/919256792631",
    icon: <SiWhatsapp size={18} color="default" title="WhatsApp" />,
  },
  {
    label: "Email",
    detail: email,
    href: `mailto:${email}`,
    icon: <SiGmail size={18} color="default" title="Gmail" />,
  },
  {
    label: "Resume",
    detail: "View my experience",
    href: resume,
    icon: <FileText size={18} strokeWidth={1.8} />,
  },
];

export function Contact() {
  return (
    <div id="contact" className="w-full py-2 sm:py-3">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full overflow-hidden border border-black/15 bg-[#fffefa] p-5 shadow-[0_12px_36px_rgba(20,20,20,0.07)] sm:p-7 lg:p-8"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-[#ff642d]" />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="flex min-w-0 flex-col items-start">
            <span className="inline-flex items-center gap-2 border border-[#d8d1c5] bg-[#f7f4ed] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-black">
              <span className="relative flex h-2 w-2">
                <motion.span
                  className="absolute inline-flex h-full w-full rounded-full bg-[#ff642d]"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.65, 0, 0.65] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff642d]" />
              </span>
              Open to opportunities
            </span>

            <h2 className="mt-5 max-w-xl font-['Archivo',sans-serif] text-3xl font-semibold leading-tight tracking-tight text-black sm:text-4xl">
              Let&apos;s build something useful.
            </h2>
            <p className="mt-4 max-w-lg font-['Archivo',sans-serif] text-sm leading-7 text-neutral-700 sm:text-base">
              Have an idea, a project, or an opportunity? I&apos;m happy to talk
              about machine learning, data science, and software that solves
              practical problems.
            </p>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Let's build something useful")}`}
              className="group mt-6 inline-flex min-h-11 items-center gap-2 bg-[#ff642d] px-4 py-2.5 font-['Archivo',sans-serif] text-sm font-semibold text-white shadow-[0_6px_18px_rgba(213,70,24,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e94f1c] hover:shadow-[0_10px_24px_rgba(213,70,24,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff642d] focus-visible:ring-offset-2 active:scale-[0.98] sm:px-5"
            >
              <Mail size={16} />
              Start a conversation
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href={`mailto:${email}`}
              className="mt-4 break-all font-mono text-xs text-[#045B96] underline decoration-[#045B96]/35 underline-offset-4 transition-colors hover:text-[#c84114] hover:decoration-[#c84114] sm:text-sm"
            >
              {email}
            </a>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {contactLinks.map(({ label, detail, href, icon }, index) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: 3, y: -2 }}
                whileTap={{ scale: 0.99 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group flex min-w-0 items-center gap-3 border border-black/10 bg-white p-3.5 text-black transition-colors hover:border-[#ff642d]/60 hover:bg-[#fff8f3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045B96] sm:p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#045B96]/20 bg-[#045B96]/[0.05] text-[#045B96] transition-colors group-hover:border-[#ff642d]/30 group-hover:bg-[#ff642d]/[0.08] group-hover:text-[#c84114]">
                  {icon}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block font-['Archivo',sans-serif] text-sm font-semibold">
                    {label}
                  </span>
                  <span className="mt-0.5 block truncate font-['Archivo',sans-serif] text-xs text-neutral-600">
                    {detail}
                  </span>
                </span>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-neutral-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c84114]"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
