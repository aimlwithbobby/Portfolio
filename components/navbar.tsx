"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, BriefcaseBusiness, Home, Menu, UserRound, Wrench, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BobbyWordmark } from "./bobby-wordmark";

const navItems = [
  { label: "About", href: "/about", icon: UserRound },
  { label: "Projects", href: "/projects", icon: BriefcaseBusiness },
  { label: "Toolkit", href: "/skills", icon: Wrench },
  { label: "Writing", href: "/blog", icon: BookOpen },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 flex justify-center px-3 pt-2 sm:px-6 sm:pt-3"
    >
      <div className="relative flex w-fit max-w-full items-center justify-between gap-2 rounded-full border border-black/[0.08] bg-[#fffdf9]/90 p-1.5 pl-2.5 shadow-[0_8px_30px_rgba(35,28,20,0.09)] backdrop-blur-xl sm:pl-3">
        <Link href="/" aria-label="Bobby home" className="group inline-flex shrink-0 items-center rounded-full px-2 py-1">
          <BobbyWordmark className="text-sm" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 rounded-full bg-[#f3f0ea] p-0.5 md:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-medium transition-colors duration-200 ${active ? "text-[#a93d1b]" : "text-[#55514c] hover:text-[#171717]"}`}
              >
                {active && <motion.span layoutId="navbar-active-pill" className="absolute inset-0 rounded-full bg-white shadow-sm" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                <item.icon aria-hidden="true" className="relative z-10 h-3.5 w-3.5" strokeWidth={1.8} />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            href="/#contact"
            className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-[#f15a2a] px-3 text-[11px] font-semibold text-white shadow-[0_3px_10px_rgba(241,90,42,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d94a20] hover:shadow-[0_6px_16px_rgba(217,74,32,0.25)] active:translate-y-0"
          >
            Let&apos;s talk
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#24211f] transition-colors hover:bg-[#f3f0ea] md:hidden"
          >
            {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="absolute left-0 right-0 top-[calc(100%+0.6rem)] rounded-[1.4rem] border border-black/[0.08] bg-[#fffdf9] p-2 shadow-[0_16px_40px_rgba(35,28,20,0.14)] md:hidden"
            >
              <Link href="/" onClick={() => setOpen(false)} className={`flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium ${pathname === "/" ? "bg-[#fff0e8] text-[#a93d1b]" : "text-[#45413c] hover:bg-[#f3f0ea]"}`}>
                <Home className="h-4 w-4" /> Home
              </Link>
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium ${isActive(item.href) ? "bg-[#fff0e8] text-[#a93d1b]" : "text-[#45413c] hover:bg-[#f3f0ea]"}`}>
                  <item.icon className="h-4 w-4" /> {item.label}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      <motion.span
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0, boxShadow: ["0 2px 8px rgba(0,0,0,0.06)", "0 4px 18px rgba(241,90,42,0.16)", "0 2px 8px rgba(0,0,0,0.06)"] }}
        transition={{ opacity: { duration: 0.35, delay: 0.4 }, y: { duration: 0.35, delay: 0.4 }, boxShadow: { duration: 2.8, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute right-3 top-[calc(100%+0.45rem)] z-20 hidden items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2 text-[10px] font-medium text-neutral-800 lg:inline-flex lg:right-6 lg:top-3 lg:px-4 lg:text-xs"
      >
        <motion.span
          className="h-2 w-2 rounded-full bg-[#f15a2a]"
          animate={{ scale: [1, 1.35, 1], opacity: [1, 0.65, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        Open for Intern Roles and Contribute
      </motion.span>
    </motion.header>
  );
}

