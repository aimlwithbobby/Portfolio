"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Water background depth */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#7dd3f8]/20 to-[#045b96]/40" />

      {/* Deep water layer */}
      <div className="absolute bottom-0 left-0 h-[160px] w-full bg-gradient-to-t from-[#045b96]/70 to-transparent" />

      {/* Wave 1 (back - slow, soft) */}
      <motion.svg
        className="absolute bottom-0 left-0 h-[140px] w-[200%] opacity-50"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        animate={{ x: ["0%", "-50%"], y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
      >
        <path
          fill="url(#waveGradient1)"
          d="M0,160 C240,260 480,60 720,160 C960,260 1200,60 1440,160 L1440,320 L0,320 Z"
        />
        <defs>
          <linearGradient id="waveGradient1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3f8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#045b96" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Wave 2 (mid layer) */}
      <motion.svg
        className="absolute bottom-0 left-0 h-[120px] w-[200%] opacity-70"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        animate={{ x: ["-50%", "0%"], y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
      >
        <path
          fill="url(#waveGradient2)"
          d="M0,190 C200,100 420,280 720,180 C980,90 1180,250 1440,170 L1440,320 L0,320 Z"
        />
        <defs>
          <linearGradient id="waveGradient2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a4def9bb" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#045b96" stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Wave 3 (front - sharper highlight) */}
      <motion.svg
        className="absolute bottom-0 left-0 h-[100px] w-[200%] opacity-90"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        animate={{ x: ["0%", "-50%"], y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      >
        <path
          fill="url(#waveGradient3)"
          d="M0,220 C260,140 480,260 720,200 C960,140 1180,260 1440,200 L1440,320 L0,320 Z"
        />
        <defs>
          <linearGradient id="waveGradient3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#05aef7" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Footer content */}
      <div className="relative px-4 py-14 text-center">
        <p className="text-sm font-medium text-white dark:text-slate-200">
          © {new Date().getFullYear()} Bobby Balyan
        </p>

        <p className="mt-2 text-white/90 dark:text-slate-400">
          AI, Machine Learning, and Full Stack Development.
        </p>
      </div>
    </footer>
  );
}