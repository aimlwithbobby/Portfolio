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
  "mb-4 text-xs font-medium uppercase tracking-[0.16em] text-neutral-500";

const linkClass =
  "inline-flex items-center gap-1.5 text-sm text-neutral-600 transition-colors hover:text-[#045B96]";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-16 w-full border-t border-neutral-200 bg-white px-5 pb-6 pt-10 text-neutral-900 sm:px-8 sm:pt-12">
      <div className="mx-auto max-w-6xl">
        {/* Brand */}
        <div className="flex items-start justify-between gap-5">
          <div>
            <Link
              href="/"
              className="inline-flex items-center font-['Archivo',sans-serif] text-2xl font-semibold tracking-tight text-neutral-900 transition-colors hover:text-[#045B96] sm:text-3xl"
            >
              Bobby Balyan
              <span className="ml-1 text-[#045B96]">.</span>
            </Link>

            <p className="mt-2 text-sm text-neutral-500">
              AI/ML Engineer · Full Stack Builder
            </p>
          </div>

          {/* Back to top */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-neutral-200 text-neutral-600 transition-colors hover:border-[#045B96] hover:text-[#045B96]"
          >
            <ArrowUp size={17} strokeWidth={1.6} />
          </button>
        </div>

        {/* Footer links */}
        <div className="mt-9 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-neutral-200 py-8 md:grid-cols-3">
          {/* Navigation */}
          <div>
            <p className={headingClass}>Explore</p>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-3"
            >
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={linkClass}
                >
                  {item.label}
                  <ArrowUpRight size={12} className="text-[#045B96]" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Social links */}
          <div>
            <p className={headingClass}>Connect</p>

            <div className="flex flex-col items-start gap-3">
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

          {/* Short note */}
          
        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-2 border-t border-neutral-200 pt-5 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Bobby Balyan. All rights reserved.
          </p>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1 text-neutral-500 transition-colors hover:text-[#045B96]"
          >
            Get in touch
            <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </footer>
  );
}