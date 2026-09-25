"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Home,
  UserCircle2,
  LayoutGrid,
  FileText,
  NotebookPen,
  Rocket,
  Wrench,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "About", href: "/about", icon: UserCircle2 },
  { label: "Projects", href: "/projects", icon: LayoutGrid },
  { label: "Tech", href: "/skills", icon: Wrench },
  { label: "Blog", href: "/blog", icon: FileText },
  { label: "Notes", href: "/notes", icon: NotebookPen },
  { label: "Research", href: "/research", icon: Rocket },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 flex justify-center px-4 pt-2 sm:px-6 sm:pt-3">
      <div
       className={cn(
  "inline-flex items-center gap-1 rounded-full border px-2 py-[1px] transition-all duration-300 backdrop-blur-xl",
  scrolled
    ? "border-white/35 bg-white shadow-[0_8px_25px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-white/10 dark:bg-[#0b1220]/85 dark:shadow-[0_8px_25px_rgba(0,0,0,0.45)]"
    : "border-white/25 bg-white shadow-[0_8px_25px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-white/10 dark:bg-[#0b1220]/70 dark:shadow-[0_8px_25px_rgba(0,0,0,0.45)]"
)}
      >
        <Link
          href="/"
          className={cn(
            "inline-flex h-7 w-8 items-center justify-center rounded-full transition-all duration-200",
            pathname === "/"
              ? "bg-slate-200/80 text-[#045b96] dark:bg-white/[0.1] dark:text-cyan-300"
              : "text-slate-600 hover:bg-slate-200/70 hover:text-[#045b96] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-cyan-300"
          )}
          aria-label="Home"
        >
          <Home className="h-3.5 w-3.5" />
        </Link>

        <span className="mx-1 h-4 w-px bg-white dark:bg-white/10" />

        <nav className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex h-8 items-center gap-2 rounded-full px-2.5 text-sm transition-all duration-200",
                  pathname === item.href
                    ? "bg-slate-200/80 text-[#045b96] dark:bg-white/[0.1] dark:text-cyan-300"
                    : "text-slate-600 hover:bg-slate-200/70 hover:text-[#045b96] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-cyan-300"
                )}
              >
                <Icon className="h-3.5 w-3.5 opacity-75" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <span className="mx-1 hidden h-4 w-px bg-slate-300/70 dark:bg-white/10 md:block" />

        <div className="hidden items-center gap-0.5 md:flex">
  <ThemeToggle />
  <a
    href="/resume"
    target="_blank"
    className="inline-flex h-8 items-center gap-2 rounded-full px-2.5 text-sm text-slate-600 transition-all duration-200 hover:bg-slate-200/70 hover:text-[#045b96] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-cyan-300"
  >
    Resume
  </a>
</div>

        <div className="flex items-center gap-[2px] md:hidden">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-all duration-200 hover:bg-slate-200/70 hover:text-[#045b96] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-cyan-300"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute left-4 right-4 top-[3.8rem] rounded-2xl border border-white/30 bg-white/88 p-2 shadow-[0_12px_30px_rgba(0,0,0,0.14)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1220]/88 md:hidden"
          >
            <div className="flex flex-col gap-1">
              <Link
                href="/"
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-xl px-3 text-sm transition-all duration-200",
                  pathname === "/"
                    ? "bg-slate-200/80 text-[#045b96] dark:bg-white/[0.1] dark:text-cyan-300"
                    : "text-slate-600 hover:bg-slate-200/70 hover:text-[#045b96] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-cyan-300"
                )}
              >
                <Home className="h-3.5 w-3.5 opacity-75" />
                Home
              </Link>

              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex h-9 items-center gap-2 rounded-xl px-3 text-sm transition-all duration-200",
                      pathname === item.href
                        ? "bg-slate-200/80 text-[#045b96] dark:bg-white/[0.1] dark:text-cyan-300"
                        : "text-slate-600 hover:bg-slate-200/70 hover:text-[#045b96] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-cyan-300"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5 opacity-75" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}