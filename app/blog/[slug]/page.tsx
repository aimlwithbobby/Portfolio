import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Sparkles,
} from "lucide-react";

const posts = [
  {
    slug: "pattern-recognition",
    title: "Pattern Recognition: The Skill That Runs Everything",
    tag: "Artificial Intelligence",
    date: "April 20, 2026",
    readTime: "5 min read",
    image: "/pattern_recoginition.png",
    description:
      "From how your brain reads a sentence to how a machine detects disease in an X-ray, pattern recognition is the invisible engine behind intelligence.",
  },
];

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogDetailPage({
  params,
}: BlogDetailPageProps) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) notFound();

  return (
    <main className="min-h-screen bg-white text-slate-800 dark:bg-[#101419] dark:text-slate-200">
      <div className="mx-auto max-w-[1080px] px-5 pb-20 pt-7 sm:px-8 sm:pt-10">
        {/* Top navigation */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-5 dark:border-white/10">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-[#045b96] dark:text-slate-400 dark:hover:text-blue-300"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            All articles
          </Link>

          <span className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
            <BookOpen size={14} />
            Research notes
          </span>
        </div>

        {/* Article heading */}
        <header className="mx-auto max-w-[850px] pb-8 pt-10 sm:pt-14">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-xs">
            <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.12em] text-[#045b96] dark:text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4188F6]" />
              {post.tag}
            </span>

            <span className="text-slate-300 dark:text-slate-600">/</span>

            <span className="text-slate-500 dark:text-slate-400">
              {post.date}
            </span>

            <span className="text-slate-300 dark:text-slate-600">/</span>

            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <Clock3 size={13} />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-6 max-w-[820px] text-[34px] font-semibold leading-[1.13] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-[44px] md:text-[54px]">
            {post.title}
          </h1>

          <p className="mt-6 max-w-[700px] text-base leading-7 text-slate-600 dark:text-slate-400 sm:text-[18px] sm:leading-8">
            {post.description}
          </p>

          <div className="mt-7 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4188F6]/25 bg-[#4188F6]/10 text-xs font-bold text-[#045b96] dark:text-blue-300">
              BB
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Bobby Balyan
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                AI/ML Engineer · Full Stack Builder
              </p>
            </div>
          </div>
        </header>

        {/* Featured image */}
        <figure className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/[0.03]">
          <Image
            src={post.image}
            alt="Illustration representing pattern recognition and artificial intelligence"
            width={1200}
            height={675}
            priority
            sizes="(max-width: 768px) 100vw, 1080px"
            className="aspect-[16/8] w-full object-cover sm:aspect-[16/7.5]"
          />
        </figure>

        {/* Article layout */}
        <div className="mx-auto mt-10 grid max-w-[850px] grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_170px] md:gap-12">
          <article className="min-w-0 space-y-7 text-[15.5px] leading-[1.9] text-slate-600 dark:text-slate-300 sm:text-base">
            <p className="text-[17px] leading-[1.9] text-slate-700 dark:text-slate-200 sm:text-[18px]">
              Before you read this sentence, your brain had already predicted
              what words were likely to come next. That is pattern recognition:
              quiet, fast, and so deeply built into human thinking that we rarely
              notice it happening.
            </p>

            <p>
              Pattern recognition is the ability to detect structure,
              regularity, or meaningful relationships in data. The data can be
              visual, numerical, textual, audio-based, or behavioral. In simple
              terms, it is the process of finding signal inside noise.
            </p>

            <section className="space-y-4 pt-5">
              <h2 className="border-l-[3px] border-[#4188F6] pl-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-[27px]">
                Why It Matters in AI
              </h2>

              <p>
                Machine learning systems work by learning patterns from
                examples. A fraud detection model learns spending behavior. A
                recommendation system learns user preference. A computer vision
                model learns edges, textures, shapes, and objects. The better
                the model understands the pattern, the better it performs on
                new data.
              </p>

              <p>
                In computer vision, pattern recognition helps systems identify
                objects, detect defects, read medical scans, and track movement
                in real time. In natural language processing, it helps models
                understand relationships between words, topics, meaning, and
                context.
              </p>
            </section>

            <section className="space-y-4 pt-5">
              <h2 className="border-l-[3px] border-[#4188F6] pl-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-[27px]">
                The Human Side
              </h2>

              <p>
                Humans also rely on pattern recognition constantly. We
                recognize faces, understand tone in conversations, predict
                traffic movement, and notice when something feels unusual.
                Experience improves pattern recognition because the brain stores
                more examples to compare against.
              </p>

              <p>
                This is also why engineers become faster at debugging over
                time. They recognize error patterns, failure modes, performance
                issues, and system behavior from previous experience.
              </p>
            </section>

            <section className="space-y-4 pt-5">
              <h2 className="border-l-[3px] border-[#4188F6] pl-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-[27px]">
                The Risk of False Patterns
              </h2>

              <p>
                Pattern recognition is powerful, but it can also mislead. In
                machine learning, this is called overfitting: the model
                memorizes noise instead of learning the true structure. In
                human thinking, it appears when we see connections that are not
                really there.
              </p>

              <p>
                Good AI engineering requires testing, validation, and careful
                interpretation. A pattern is useful only when it generalizes
                beyond the data where it was first observed.
              </p>
            </section>

            <section className="space-y-4 pt-5">
              <h2 className="border-l-[3px] border-[#4188F6] pl-4 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-[27px]">
                Final Thought
              </h2>

              <p>
                Pattern recognition is not just a machine learning concept. It
                is one of the deepest foundations of intelligence. The better
                we become at identifying useful patterns, questioning weak
                ones, and building systems around meaningful signals, the
                better engineers and thinkers we become.
              </p>
            </section>

            {/* End of article */}
            <div className="border-t border-slate-200 pt-6 dark:border-white/10">
              <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-4 dark:bg-white/[0.035]">
                <Sparkles
                  size={18}
                  className="mt-0.5 shrink-0 text-[#4188F6]"
                />
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                  The goal is not just to find patterns, but to understand
                  which patterns are meaningful and whether they hold up in
                  the real world.
                </p>
              </div>
            </div>
          </article>

          {/* Article sidebar */}
          <aside className="md:sticky md:top-8 md:self-start">
            <div className="border-t border-slate-200 pt-4 dark:border-white/10 md:border-t-0 md:pt-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                In this article
              </p>

              <nav className="mt-4 flex flex-wrap gap-2 md:flex-col md:gap-3">
                {[
                  "Why It Matters in AI",
                  "The Human Side",
                  "The Risk of False Patterns",
                  "Final Thought",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 md:border-0 md:px-0 md:py-0"
                  >
                    {item}
                  </span>
                ))}
              </nav>

              <div className="mt-7 hidden border-t border-slate-200 pt-4 dark:border-white/10 md:block">
                <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
                  Exploring ideas at the intersection of AI, engineering, and
                  everyday life.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom navigation */}
        <footer className="mt-14 border-t border-slate-200 pt-6 dark:border-white/10">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 transition-colors hover:border-[#4188F6]/50 hover:bg-[#4188F6]/5 dark:border-white/10 dark:hover:bg-white/[0.04]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#4188F6]/10 text-[#045b96] dark:text-blue-300">
              <ArrowLeft size={16} />
            </span>

            <span>
              <span className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
                Back to research
              </span>
              <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                Explore more articles
              </span>
            </span>

            <ArrowRight
              size={16}
              className="ml-3 text-slate-400 transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/blog"
            aria-label="Return to blog"
            className="float-right mt-3 inline-flex items-center gap-1.5 py-2 text-xs font-medium text-slate-500 transition-colors hover:text-[#045b96] dark:hover:text-blue-300"
          >
            More articles <ArrowUpRight size={14} />
          </Link>
        </footer>
      </div>
    </main>
  );
}