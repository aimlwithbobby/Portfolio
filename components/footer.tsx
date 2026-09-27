
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden">
    
      

      {/* Evolution graphic */}
      <div className="relative mx-auto mt-8 flex max-w-6xl justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-full max-w-[850px]"
        >
          <Image
            src="/evolution-transparent.png"
            alt="Human evolution from early ancestors to modern human"
            width={850}
            height={478}
            className="mx-auto h-auto w-full object-contain drop-shadow-[0_15px_25px_rgba(0,50,80,0.18)]"
            priority={false}
          />

          {/* Subtle AI glow around the final figure */}
          <motion.div
            animate={{
              opacity: [0.15, 0.35, 0.15],
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute right-[8%] top-[15%] -z-10 h-28 w-28 rounded-full bg-cyan-300/40 blur-3xl"
          />
        </motion.div>
      </div>

      {/* Small evolution line */}
      <div className="mx-auto mt-[-5px] h-px w-[70%] max-w-3xl bg-gradient-to-r from-transparent via-white/40 to-transparent" />

      {/* Footer content */}
      <div className="relative px-4 pb-12 pt-8 text-center">
        <p className="text-sm font-medium text-black dark:text-slate-200">
          © {new Date().getFullYear()} Coded & Crafted by BOBBY
        </p>

        <p className="mt-3 text-xs tracking-wide text-black dark:text-slate-500">
         Open to Opportunities: AI · Machine Learning · Computer Vision · Full Stack Development
        </p>
      </div>
    </footer>
  );
}

