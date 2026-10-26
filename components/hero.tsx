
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
        {/* Name: enters from the left */}
        <motion.p
          initial={{ x: -70, opacity: 0, color: "#000000" }}
          animate={{
            x: 0,
            opacity: 1,
            color: ["#000000", "#555555", "#ffffff"],
            WebkitTextStroke: [
              "0px transparent",
              "0.4px #000000",
              "0.8px #000000",
            ],
          }}
          transition={{
            x: {
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            },
            opacity: {
              duration: 0.8,
            },
            color: {
              duration: 2.8,
              delay: 0.4,
              ease: "easeInOut",
            },
            WebkitTextStroke: {
              duration: 2.8,
              delay: 0.4,
              ease: "easeInOut",
            },
          }}
          className="hero-name mb-3 self-start text-left text-xl font-semibold tracking-tight sm:mb-4 sm:text-2xl lg:text-3xl"
        >
          Bobby Balyan
        </motion.p>

        <PixelHeading onDone={() => setReady(true)} />

        <DetectSubtitle ready={ready} />

        <a
          href="#about"
          aria-label="Scroll down to About Me"
          className={`group mt-20 inline-flex flex-col items-center gap-2.5 text-neutral-400 transition-all duration-700 hover:text-[#045b96] dark:text-neutral-500 dark:hover:text-blue-300 sm:mt-24 ${
            ready
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0"
          }`}
        >
          <span className="font-['Archivo',sans-serif] text-[9px] font-medium uppercase tracking-[0.22em] sm:text-[10px]">
            Scroll to explore
          </span>

          <ChevronDown
            className="h-4 w-4 animate-bounce sm:h-5 sm:w-5"
            strokeWidth={1.5}
          />
        </a>
      </div>
    </section>
  );
}
