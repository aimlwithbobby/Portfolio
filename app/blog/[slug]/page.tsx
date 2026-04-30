import Link from "next/link";
import { notFound } from "next/navigation";

const posts = [
  {
    slug: "pattern-recognition",
    title: "Pattern Recognition: The Skill That Runs Everything",
    tag: "AI",
    date: "April 20, 2026",
    image: "/pattern_recoginition.png",
  },
];

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const post = posts.find((item) => item.slug === params.slug);

  if (!post) notFound();

  return (
    <main className="bg-white px-4 pt-10 pb-24 text-black sm:px-6">
      <div className="mx-auto max-w-[850px]">
        <Link
          href="/blog"
          className="text-sm font-medium text-neutral-600 transition hover:text-black"
        >
          ← Back to Blog
        </Link>

        <header className="mt-8">
          <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
            {post.tag} · {post.date}
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-600">
            From how your brain reads a sentence to how a machine detects
            disease in an X-ray, pattern recognition is the invisible engine
            behind intelligence.
          </p>
        </header>

        <div className="mt-10 overflow-hidden rounded-2xl bg-neutral-100">
          <img
            src={post.image}
            alt={post.title}
            className="h-[360px] w-full object-cover"
          />
        </div>

        <article className="mt-10 space-y-6 text-[16px] leading-8 text-neutral-700">
          <p>
            Before you read this sentence, your brain had already predicted what
            words were likely to come next. That is pattern recognition: quiet,
            fast, and so deeply built into human thinking that we rarely notice
            it happening.
          </p>

          <p>
            Pattern recognition is the ability to detect structure, regularity,
            or meaningful relationships in data. The data can be visual,
            numerical, textual, audio-based, or behavioral. In simple terms, it
            is the process of finding signal inside noise.
          </p>

          <h2 className="pt-4 text-2xl font-semibold text-black">
            Why It Matters in AI
          </h2>

          <p>
            Machine learning systems work by learning patterns from examples. A
            fraud detection model learns spending behavior. A recommendation
            system learns user preference. A computer vision model learns edges,
            textures, shapes, and objects. The better the model understands the
            pattern, the better it performs on new data.
          </p>

          <p>
            In computer vision, pattern recognition helps systems identify
            objects, detect defects, read medical scans, and track movement in
            real time. In natural language processing, it helps models understand
            relationships between words, topics, meaning, and context.
          </p>

          <h2 className="pt-4 text-2xl font-semibold text-black">
            The Human Side
          </h2>

          <p>
            Humans also rely on pattern recognition constantly. We recognize
            faces, understand tone in conversations, predict traffic movement,
            and notice when something feels unusual. Experience improves pattern
            recognition because the brain stores more examples to compare
            against.
          </p>

          <p>
            This is also why engineers become faster at debugging over time.
            They recognize error patterns, failure modes, performance issues,
            and system behavior from previous experience.
          </p>

          <h2 className="pt-4 text-2xl font-semibold text-black">
            The Risk of False Patterns
          </h2>

          <p>
            Pattern recognition is powerful, but it can also mislead. In machine
            learning, this is called overfitting: the model memorizes noise
            instead of learning the true structure. In human thinking, it appears
            when we see connections that are not really there.
          </p>

          <p>
            Good AI engineering requires testing, validation, and careful
            interpretation. A pattern is useful only when it generalizes beyond
            the data where it was first observed.
          </p>

          <h2 className="pt-4 text-2xl font-semibold text-black">
            Final Thought
          </h2>

          <p>
            Pattern recognition is not just a machine learning concept. It is one
            of the deepest foundations of intelligence. The better we become at
            identifying useful patterns, questioning weak ones, and building
            systems around meaningful signals, the better engineers and thinkers
            we become.
          </p>
        </article>

        <section className="mt-16 border-t border-neutral-200 pt-8">
          <h3 className="text-lg font-semibold">Related posts</h3>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Link
              href="/blog"
              className="rounded-xl bg-neutral-100 p-5 transition hover:bg-neutral-200"
            >
              <p className="text-sm font-semibold">
                Building Useful AI Systems
              </p>
              <p className="mt-2 text-sm text-neutral-600">
                Notes on moving from models to real products.
              </p>
            </Link>

            <Link
              href="/blog"
              className="rounded-xl bg-neutral-100 p-5 transition hover:bg-neutral-200"
            >
              <p className="text-sm font-semibold">Full Stack ML Thinking</p>
              <p className="mt-2 text-sm text-neutral-600">
                Connecting models, APIs, and interfaces.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}