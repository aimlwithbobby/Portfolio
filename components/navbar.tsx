"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Toolkit", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#090b0f]/85 px-5 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex h-[68px] max-w-5xl items-center justify-between">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-neutral-100 transition-colors hover:text-white"
        >
          bobby<span className="text-blue-400">.</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 sm:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`rounded-full px-3 py-2 text-sm transition-colors ${
                item.href === pathname
                  ? "bg-white/[0.06] text-white"
                  : "text-neutral-500 hover:bg-white/[0.04] hover:text-neutral-200"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          className="inline-flex h-9 w-9 items-center justify-center text-neutral-400 transition-colors hover:text-white sm:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-5xl flex-col border-t border-white/[0.08] py-2 sm:hidden"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-sm text-neutral-400 transition-colors hover:bg-white/[0.04] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
