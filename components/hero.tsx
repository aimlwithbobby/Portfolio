"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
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
        {/* Name: slides in from the left, white with soft grey shadow */}
        <motion.p
  initial={{ x: -120, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{
    x: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
    opacity: { duration: 0.8 },
  }}
  className="hero-name mt-6 mb-3 self-start text-center text-xl font-semibold tracking-tight sm:mt-8 sm:mb-4 sm:text-2xl lg:mt-10 lg:text-3xl"
>
  <span className="inline-flex items-center font-['Archivo',sans-serif] font-semibold tracking-tight text-[#687281]">
    Bobby Balyan
    <span className="ml-1 text-[#1C6CC0]">.</span>
  </span>
</motion.p>

        <PixelHeading onDone={() => setReady(true)} />

        <DetectSubtitle ready={ready} />

        <div
          className={`mt-28 transition-all duration-700 sm:mt-36 ${
            ready ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          <a
            href="#about"
            aria-label="Scroll down to About Me"
            className="group inline-flex animate-bounce flex-col items-center gap-2.5 text- [#6F7887] hover:text-[#045b96] dark:text-white dark:hover:text-blue-300"
          >
            <span className="font-['Archivo',sans-serif] text-[11px] font-medium uppercase tracking-[0.22em] [text-shadow:0_2px_4px_rgba(128,128,128,0.45)] sm:text-[13px]">
              Scroll to explore
            </span>

            <ChevronDown
              className="h-4 w-4 drop-shadow-[0_2px_3px_rgba(128,128,128,0.45)] sm:h-5 sm:w-5"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </section>
  );
}