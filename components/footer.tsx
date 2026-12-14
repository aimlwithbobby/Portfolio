"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SiGithub, SiGmail, SiWhatsapp } from "@icons-pack/react-simple-icons";
import { BobbyWordmark } from "./bobby-wordmark";

function LinkedInLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="#0A66C2">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const navigation = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/aimlwithbobby", icon: <SiGithub size={17} color="default" title="GitHub" /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bobbybalyan", icon: <LinkedInLogo /> },
  { label: "WhatsApp", href: "https://wa.me/919256792631", icon: <SiWhatsapp size={17} color="default" title="WhatsApp" /> },
  { label: "Email", href: "mailto:bobbybalyanaiml@gmail.com", icon: <SiGmail size={17} color="default" title="Gmail" /> },
];

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mt-12 border-t border-black/10 bg-[#f6f3ed] px-5 py-5 text-[#171717] sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" aria-label="Bobby home" className="inline-flex w-fit items-center transition-colors hover:text-[#c44720]">
          <BobbyWordmark className="text-base" />
        </Link>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href} className="text-xs text-black/60 transition-colors hover:text-[#c44720]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {socials.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noreferrer"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-[#fffdf9] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f15a2a]/50 hover:bg-white"
            >
              {icon}
            </a>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-black/10 pt-3 sm:border-0 sm:pt-0">
          <p className="text-[11px] text-black/45">© {new Date().getFullYear()} Bobby</p>
          <Link href="/#contact" aria-label="Go to contact" title="Contact" className="text-black/45 transition-colors hover:text-[#c44720]">
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 transition-colors hover:border-[#f15a2a] hover:text-[#c44720]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.footer>
  );
}

