"use client";

import { motion, useReducedMotion } from "framer-motion";

const letters = ["B", "o", "b", "b", "y"];

export function BobbyWordmark({
  animated = false,
  className = "",
}: {
  animated?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const shouldAnimate = animated && !reduceMotion;

  return (
    <span
      aria-label="Bobby."
      className={`inline-flex items-baseline whitespace-nowrap font-['Archivo',sans-serif] font-semibold tracking-[-0.04em] text-[#171717] ${className}`}
    >
      <span className="sr-only">Bobby.</span>
      <span aria-hidden="true" className="inline-flex">
        {letters.map((letter, index) =>
          shouldAnimate ? (
            <motion.span
              key={`${letter}-${index}`}
              initial={{ opacity: 0, y: 7, scale: 0.75, clipPath: "inset(42% 42% 42% 42%)" }}
              animate={{ opacity: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 0.36, delay: index * 0.075, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {letter}
            </motion.span>
          ) : (
            <span key={`${letter}-${index}`} className="inline-block">{letter}</span>
          ),
        )}
        {shouldAnimate ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.25, y: -3 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.28, delay: letters.length * 0.075, ease: "backOut" }}
            className="ml-[1px] inline-block text-[#f15a2a]"
          >
            .
          </motion.span>
        ) : (
          <span className="ml-[1px] inline-block text-[#f15a2a]">.</span>
        )}
      </span>
    </span>
  );
}
