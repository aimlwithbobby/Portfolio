"use client";

import Link from "next/link";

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

          <p className="mx-auto mt-2 max-w-[760px] text-sm leading-6 text-black dark:text-slate-300">
            On this page, I share blogs that help me learn and grow. I write
            about ideas I explore, things I try, and lessons I pick up along the
            way. It’s a space where I think through problems, break them down,
            and understand them better by writing about them. Each post is part
            of my journey of learning something new and turning it into
            something useful.
          </p>
        </header>

        {/* Blog Grid */}
        <section className="mx-auto max-w-[500px] animate-card-in">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group relative block h-[250px] overflow-hidden rounded-2xl bg-neutral-100 shadow-[0_8px_28px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border dark:border-white/10 dark:bg-white/[0.06] dark:shadow-none dark:hover:border-white/20 dark:hover:shadow-[0_14px_40px_rgba(15,23,42,0.45)]"
            >
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/35 backdrop-blur-[0.2px] transition duration-300 group-hover:bg-black/45 dark:bg-black/45 dark:group-hover:bg-black/55" />

              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <div className="mb-3 flex items-center gap-3 text-xs text-white/80">
                  <span>Bobby Balyan</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>

                <h2 className="max-w-2xl text-2xl font-semibold leading-snug">
                  {post.title}
                </h2>

                <p className="mt-2 text-xs font-medium uppercase tracking-wide text-white/80">
                  {post.tag}
                </p>
              </div>
            </Link>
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