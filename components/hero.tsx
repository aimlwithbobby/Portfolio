"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { PixelHeading } from "./pixel-heading";
import { DetectSubtitle } from "./detect-subtitle";
import { BobbyWordmark } from "./bobby-wordmark";

const particles = [
  { x: "12%", y: "24%", delay: 0.1, size: 3 },
  { x: "83%", y: "18%", delay: 0.8, size: 4 },
  { x: "90%", y: "61%", delay: 1.4, size: 3 },
  { x: "8%", y: "68%", delay: 0.5, size: 4 },
  { x: "25%", y: "84%", delay: 1.1, size: 2 },
  { x: "72%", y: "82%", delay: 1.7, size: 3 },
];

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
      className="hfx relative isolate overflow-hidden border-b border-black/10 bg-[#fffefa] px-4 pb-10 pt-8 text-black sm:px-6 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12"
    >
      <noscript>
        <style>{`.hfx h1 .ht, .hfx .sub { opacity: 1; }`}</style>
      </noscript>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(115deg,#fffdf8_0%,#fffaf4_48%,#f8e5d2_100%)] "
      />
      {/* Subtle technical grid and ambient blue light behind the heading. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-40 dark:opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(rgba(4,91,150,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(4,91,150,0.055) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 0%, transparent 75%)",
          }}
        />

        <motion.div
          className="absolute left-1/2 top-[42%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#045B96]/10 blur-[70px] sm:h-80 sm:w-80 sm:blur-[100px]"
          animate={{ scale: [0.9, 1.12, 0.9], opacity: [0.45, 0.8, 0.45] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        {particles.map((particle, index) => (
          <motion.span
            key={index}
            className="absolute rounded-full bg-[#045B96]/60 shadow-[0_0_12px_rgba(4,91,150,0.35)]"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
            }}
            animate={{ opacity: [0.15, 0.8, 0.15], y: [0, -9, 0] }}
            transition={{
              duration: 3.5,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.12 }}
          className="mb-3 flex items-center justify-center sm:mb-4"
        >
          <BobbyWordmark animated className="text-xl sm:text-2xl lg:text-3xl" />
        </motion.div>

        <div className="relative w-full py-3 sm:py-5">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-px w-[min(90%,780px)] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#045B96]/35 to-transparent"
            animate={{ opacity: [0.15, 0.6, 0.15], scaleX: [0.85, 1, 0.85] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <PixelHeading onDone={() => setReady(true)} />
        </div>

        <div className="mt-3 w-full max-w-3xl px-1 sm:mt-4 sm:px-3">
          <DetectSubtitle ready={ready} />
        </div>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.45 }} className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9">
          <a href="#latest-projects" className="group inline-flex items-center gap-2 bg-[#ff642d] px-5 py-3 font-sans text-sm font-semibold text-white shadow-[0_8px_22px_rgba(213,70,24,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e94f1c] hover:shadow-[0_12px_28px_rgba(213,70,24,0.30)] active:scale-[0.98]">
            Explore my work
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 border border-black/60 bg-white/70 px-5 py-3 font-sans text-sm font-semibold text-black transition-all duration-200 hover:-translate-y-0.5 hover:border-black hover:bg-white active:scale-[0.98]">
            Let’s connect
          </a>
        </motion.div>

        <motion.div
          className={`mt-16 transition-all duration-700 sm:mt-20 lg:mt-24 ${
            ready ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          <a
            href="#about"
            aria-label="Scroll down to About Me"
            className="group inline-flex animate-bounce flex-col items-center gap-2.5 text-[#6F7887] transition-colors hover:text-[#045B96] dark:text-white dark:hover:text-blue-300"
          >
            <span className="font-['Archivo',sans-serif] text-[11px] font-medium uppercase tracking-[0.2em] sm:text-[13px]">
              Scroll to explore
            </span>
            <ChevronDown
              className="h-4 w-4 drop-shadow-[0_2px_3px_rgba(4,91,150,0.25)] sm:h-5 sm:w-5"
              strokeWidth={1.5}
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

