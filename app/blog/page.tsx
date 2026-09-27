"use client";

import Link from "next/link";
import { ArrowRight, Link2 } from "lucide-react";
import { motion } from "framer-motion";

const posts = [
  {
    title: "Pattern Recognition: The Skill That Runs Everything",
    tag: "AI",
    date: "April 20, 2026",
    image: "/pattern_recoginition.png",
    slug: "pattern-recognition",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen px-4 pt-6 pb-24 text-black dark:text-slate-100">
      <div className="mx-auto max-w-[1000px]">
        {/* Heading */}
        <header className="mb-10 text-center animate-fade-up">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Blog
          </h1>
        </header>

        {/* Blog Grid */}
        <section className="mx-auto grid max-w-[1000px] gap-4 animate-card-in md:grid-cols-2">
          {posts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="flex min-h-[180px] w-full overflow-hidden rounded-[16px] border border-[#DEDEDE] bg-[#EBEEEF] shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d8dcdd] hover:bg-[#e3e7e8] hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/[0.055] dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.085] dark:hover:shadow-[0_12px_35px_rgba(15,23,42,0.45)]"
            >
              {/* Left: photo */}
              <div className="relative w-[38%] shrink-0 sm:w-[160px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Right: content */}
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-start gap-2.5">
                    <Link2 className="mt-1 h-4 w-4 shrink-0 text-[#0a5ea8] dark:text-slate-400" />
                    <h3 className="text-base font-semibold leading-snug tracking-tight text-[#0a5ea8] dark:text-slate-100">
                      {post.title}
                    </h3>
                  </div>

                  <p className="mt-2 text-[13.5px] leading-6 text-neutral-700 dark:text-slate-300">
                    {post.date}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <span className="rounded-full border border-white/60 bg-white/70 px-2.5 py-0.5 text-xs text-[#0a5ea8] dark:border-white/10 dark:bg-white/[0.055] dark:text-slate-300">
                      {post.tag}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 transition hover:text-[#0a5ea8] dark:text-slate-100 dark:hover:text-white"
                  >
                    Read post
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </section>

        {/* Footer */}
        <div className="mt-12 text-center animate-fade-soft">
          <h3 className="text-sm font-semibold text-neutral-500 dark:text-slate-400">
            Earlier posts
          </h3>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes cardIn {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes fadeSoft {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-up {
          animation: fadeUp 0.7s ease-out both;
        }

        .animate-card-in {
          animation: cardIn 0.8s ease-out 0.15s both;
        }

        .animate-fade-soft {
          animation: fadeSoft 0.8s ease-out 0.35s both;
        }
      `}</style>
    </main>
  );
}