"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowUp, Github, Linkedin, Mail } from "lucide-react";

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
const headingClass =
  "mb-3 text-xs font-medium font-['Archivo',sans-serif] uppercase tracking-[0.16em] text-neutral-700";

const linkClass =
  "inline-flex items-center font-['Archivo',sans-serif] gap-1.5 text-sm text-black transition-colors hover:text-[#045B96]";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-10 w-full border-t border-neutral-300 bg-neutral-200 px-5 pb-4 pt-6 text-black sm:px-8 sm:pt-7">
      <div className="mx-auto max-w-6xl">
        {/* Brand */}
        <div className="flex items-start justify-between gap-5">
          <div>
            <Link
              href="/"
              className="inline-flex items-center font-['Archivo',sans-serif] text-xl font-semibold tracking-tight text-black transition-colors hover:text-[#045B96] sm:text-2xl"
            >
              Bobby Balyan
              <span className="ml-1 text-[#045B96]">.</span>
            </Link>

            <p className="mt-1 text-sm font-['Archivo',sans-serif] text-neutral-700">
              AI/ML Engineer · Full Stack Builder
            </p>
          </div>

          {/* Back to top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-8 w-8 font-['Archivo',sans-serif] shrink-0 items-center justify-center border border-neutral-400 text-black transition-colors hover:border-[#045B96] hover:text-[#045B96]"
          >
            <ArrowUp size={16} strokeWidth={1.6} />
          </button>
        </div>

        {/* Footer links */}
        <div className="mt-5 grid font-['Archivo',sans-serif] grid-cols-2 gap-x-8 gap-y-5 border-t border-neutral-300 py-5">
          {/* Navigation */}
          <div>
            <p className={headingClass}>Explore</p>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col  font-['Archivo',sans-serif] items-start gap-2"
            >
              {navigation.map((item) => (
                <Link key={item.label} href={item.href} className={linkClass}>
                  {item.label}
                  <ArrowUpRight size={12} className="text-[#045B96]" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Social links */}
          <div>
            <p className={headingClass}>Connect</p>

            <div className="flex  font-['Archivo',sans-serif] flex-col items-start gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noreferrer"}
                  className={linkClass}
                >
                  <Icon size={15} strokeWidth={1.6} />
                  {label}
                  {label !== "Email" && (
                    <ArrowUpRight size={12} className="text-[#045B96]" />
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-1 border-t border-neutral-300 pt-4 text-xs text-neutral-700 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Bobby Balyan. All rights reserved.</p>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1 text-neutral-700 transition-colors hover:text-[#045B96]"
          >
            Get in touch
            <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </footer>
  );
}