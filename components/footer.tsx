"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog & Research", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/aimlwithbobbybalyan",
    Icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bobby-balyan-9b1b1127a",
    Icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:bobbybalyanaiml@gmail.com",
    Icon: Mail,
  },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-16 w-full border-t border-slate-200 bg-white px-5 pb-7 pt-11 text-slate-800 dark:border-white/10 dark:bg-[#15191e] dark:text-slate-100 sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-6xl">
        {/* Logo and back-to-top */}
        <div className="flex items-start justify-between gap-5">
          <div>
            <Link
              href="/"
              className="inline-flex items-center text-3xl font-bold tracking-tight text-slate-950 transition-colors hover:text-[#045b96] dark:text-white dark:hover:text-blue-300"
            >
              Bobby
              <span className="ml-1 text-[#045b96] dark:text-[#65b7f5]">
                Balyan.
              </span>
            </Link>

            <p className="mt-2 text-base font-medium text-slate-600 dark:text-slate-400">
              AI/ML Engineer · Full Stack Builder
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 transition-all hover:border-[#4188F6] hover:bg-[#4188F6] hover:text-white dark:border-white/15"
          >
            <ArrowUp size={20} />
          </button>
        </div>

        {/* Navigation and social links */}
        <div className="mt-9 grid grid-cols-2 gap-x-8 gap-y-9 border-t border-slate-200 py-8 dark:border-white/10 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-[#045b96] dark:text-blue-300">
              Explore
            </p>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-3.5"
            >
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-base text-slate-700 transition-colors hover:text-[#045b96] dark:text-slate-300 dark:hover:text-blue-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-[#045b96] dark:text-blue-300">
              Connect
            </p>

            <div className="flex flex-col items-start gap-3.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noreferrer"}
                  className="inline-flex items-center gap-2.5 text-base text-slate-700 transition-colors hover:text-[#045b96] dark:text-slate-300 dark:hover:text-blue-300"
                >
                  <Icon size={17} strokeWidth={1.8} />
                  {label}
                  {label !== "Email" && <ArrowUpRight size={14} />}
                </a>
              ))}
            </div>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-[#045b96] dark:text-blue-300">
              A little note
            </p>

            <p className="max-w-xs text-base leading-7 text-slate-700 dark:text-slate-300">
              Curious about how things work, always learning, and building
              ideas into useful things.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-white/10 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Bobby Balyan. All rights reserved.</p>

         
        </div>
      </div>
    </footer>
  );
}