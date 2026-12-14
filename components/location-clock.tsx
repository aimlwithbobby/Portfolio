
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function LocationClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const t = new Date().toLocaleTimeString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });

      setTime(t);
    };

    tick();
    const id = setInterval(tick, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25 }}
      className="pointer-events-none fixed left-4 top-3 z-40 hidden items-center gap-2 border border-black/15 bg-[#fffefa]/90 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-black shadow-sm backdrop-blur sm:flex"
    >
      <span className="relative flex h-2 w-2">
        <motion.span
          className="absolute inline-flex h-full w-full rounded-full bg-[#ff642d]"
          animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
        />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff642d]" />
      </span>
      <time>{time || "--:--:--"}</time>
      <span className="text-black/45">Jalandhar · IST</span>
    </motion.div>
  );
}
