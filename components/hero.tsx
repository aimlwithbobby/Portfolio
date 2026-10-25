
"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { PixelHeading } from "./pixel-heading";
import { DetectSubtitle } from "./detect-subtitle";

export function Hero() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }

    const timer = window.setTimeout(() => setReady(true), 7000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="hfx relative overflow-hidden px-4 pb-10 pt-3 sm:px-6 sm:pb-12 sm:pt-5 lg:pt-6"
    >
      <noscript>
        <style>{`.hfx h1 .ht, .hfx .sub { opacity: 1; }`}</style>
      </noscript>

      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="hero-name mb-4 sm:mb-5">
          Bobby Balyan
        </p>

        <PixelHeading onDone={() => setReady(true)} />

        <DetectSubtitle ready={ready} />

        

        <a
          href="#about"
          aria-label="Scroll down to About Me"
          className={`group mt-24 inline-flex flex-col items-center gap-2.5 text-neutral-400 transition-all duration-700 hover:text-[#045b96] dark:text-neutral-500 dark:hover:text-blue-300 sm:mt-28 ${
            ready
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0"
          }`}
        >
          <span className="font-['Archivo',sans-serif] text-[10px] font-medium uppercase tracking-[0.24em] sm:text-[11px]">
            Scroll to explore
          </span>

          <ChevronDown
            className="h-5 w-5 animate-bounce"
            strokeWidth={1.5}
          />
        </a>
      </div>
    </section>
  );
}
