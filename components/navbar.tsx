"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Home,
  UserCircle2,
  LayoutGrid,
  NotebookPen,
  Wrench,
  Mail,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "About", href: "/about", icon: UserCircle2 },
  { label: "Case Files", href: "/projects", icon: LayoutGrid },
  { label: "Tech", href: "/skills", icon: Wrench },
  { label: "Blogs & Research", href: "/blog", icon: NotebookPen },
  { label: "Contact", href: "/#contact", icon: Mail },
];

// Shared style: light black text/icon by default, very light grey
// background on hover, solid black text/icon when this is the active route.
function navItemClasses(isActive: boolean, extra?: string) {
  return cn(
    "inline-flex items-center gap-2 rounded-full transition-all duration-200",
    isActive
      ? "text-black dark:text-white"
      : "text-black/60 hover:bg-neutral-100 hover:text-black dark:text-white/60 dark:hover:bg-white/[0.08] dark:hover:text-white",
    extra
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hash links (like /#contact) are never "active" by pathname
  const isItemActive = (href: string) =>
    href.includes("#") ? false : pathname === href;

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
          "inline-flex items-center gap-1 rounded-full border border-black/40 px-2 py-[1px] transition-all duration-300 backdrop-blur-xl",
          scrolled
            ? "bg-white shadow-[0_8px_25px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-white/40 dark:bg-[#0b1220]/85 dark:shadow-[0_8px_25px_rgba(0,0,0,0.45)]"
            : "bg-white shadow-[0_8px_25px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.6)] dark:border-white/40 dark:bg-[#0b1220]/70 dark:shadow-[0_8px_25px_rgba(0,0,0,0.45)]"
        )}
      >
        {/* Home: icon only on mobile, icon + text on desktop */}
        <Link
          href="/"
          className={navItemClasses(
            pathname === "/",
            "h-8 w-8 justify-center text-sm md:w-auto md:px-2.5"
          )}
          aria-label="Home"
        >
          <Home className="h-3.5 w-3.5 opacity-75" />
          <span className="hidden md:inline">Home</span>
        </Link>

        <span className="mx-1 h-4 w-px bg-black/15 dark:bg-white/10" />

        <nav className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={navItemClasses(
                  isItemActive(item.href),
                  "h-8 px-2.5 text-sm"
                )}
              >
                <Icon className="h-3.5 w-3.5 opacity-75" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center md:hidden">
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-black/60 transition-all duration-200 hover:bg-neutral-100 hover:text-black dark:text-white/60 dark:hover:bg-white/[0.08] dark:hover:text-white"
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
                onClick={() => setOpen(false)}
                className={navItemClasses(
                  pathname === "/",
                  "h-9 rounded-xl px-3 text-sm"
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
                    onClick={() => setOpen(false)}
                    className={navItemClasses(
                      isItemActive(item.href),
                      "h-9 rounded-xl px-3 text-sm"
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