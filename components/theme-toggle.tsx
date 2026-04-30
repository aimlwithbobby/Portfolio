"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/5 bg-white/30 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]" />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-transparent text-muted-foreground transition-all duration-200 hover:bg-white/50 hover:text-foreground dark:hover:bg-white/[0.06] dark:hover:text-white"
    >
      {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
    </button>
  );
}