import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/aimlwithbobby",
    Icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bobbybalyan",
    Icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:bobbybalyanaiml@gmail.com",
    Icon: Mail,
  },
];

const pageLinks = [
  { label: "About", href: "/about" },
  { label: "Toolkit", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/blog" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] px-5 py-6 sm:px-8">
      <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
        <Link
          href="/"
          className="w-fit text-sm font-semibold tracking-tight text-neutral-100"
        >
          bobby<span className="text-blue-400">.</span>
        </Link>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-1">
          {pageLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-3 py-2 text-xs text-neutral-500 transition-colors hover:bg-white/[0.04] hover:text-neutral-200"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Social links" className="flex flex-wrap items-center gap-1">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noreferrer"}
              aria-label={label}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs text-neutral-500 transition-colors hover:bg-white/[0.04] hover:text-neutral-200"
            >
              <Icon size={14} />
              {label}
              {label !== "Email" && <ArrowUpRight size={11} />}
            </a>
          ))}
        </nav>

        <p className="text-xs text-neutral-600 sm:text-right">
          © {new Date().getFullYear()} Bobby Balyan
        </p>
      </div>
    </footer>
  );
}
