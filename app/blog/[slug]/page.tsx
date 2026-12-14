import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Sigma,
  Sparkles,
} from "lucide-react";

const posts = [
  {
    slug: "pattern-recognition",
    title: "Pattern Recognition: From Mathematics to Machine Intelligence",
    tag: "Artificial Intelligence",
    date: "April 20, 2026",
    readTime: "8 min read",
    image: "/pattern_recoginition.png",
    description:
      "Patterns connect number sequences, graphs, human perception, and machine learning. Learn how we discover structure in data—and how mathematics helps us decide whether a pattern is real.",
  },
];

const articleSections = [
  { id: "definition", label: "What is pattern recognition?" },
  { id: "mathematics", label: "Patterns in mathematics" },
  { id: "graphs", label: "Reading patterns in graphs" },
  { id: "machine-learning", label: "From patterns to ML" },
  { id: "workflow", label: "A practical workflow" },
  { id: "false-patterns", label: "When patterns mislead" },
  { id: "takeaways", label: "Key takeaways" },
];

function SectionHeading({
  number,
  eyebrow,
  title,
  id,
}: {
  number: string;
  eyebrow: string;
  title: string;
  id?: string;
}) {
  return (
    <header
      id={id}
      className="scroll-mt-24 border-t border-slate-200 pt-5 dark:border-white/15"
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs text-[#B42318] dark:text-red-300">
          {number}
        </span>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B42318] dark:text-red-300 sm:text-xs">
          {eyebrow}
        </p>
      </div>

      <h2 className="max-w-3xl font-['Archivo',sans-serif] text-3xl font-normal leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
    </header>
  );
}

function FigureCaption({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <figcaption className="mt-4 border-t border-slate-200 pt-3 text-xs leading-6 text-slate-500 dark:border-white/10 dark:text-slate-400 sm:text-sm">
      <span className="mr-2 font-semibold text-slate-800 dark:text-slate-200">
        Figure {number}.
      </span>
      {children}
    </figcaption>
  );
}

function SequenceGraph() {
  const values = [1, 4, 9, 16, 25, 36];
  const width = 620;
  const height = 260;
  const left = 46;
  const top = 22;
  const plotWidth = 530;
  const plotHeight = 180;

  const points = values
    .map((value, index) => {
      const x = left + (index / (values.length - 1)) * plotWidth;
      const y = top + plotHeight - (value / 36) * plotHeight;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Graph of square numbers increasing quadratically"
      className="h-auto w-full"
    >
      {[0, 10, 20, 30, 40].map((tick) => {
        const y = top + plotHeight - (tick / 40) * plotHeight;

        return (
          <g key={tick}>
            <line
              x1={left}
              x2={left + plotWidth}
              y1={y}
              y2={y}
              stroke="currentColor"
              strokeOpacity="0.12"
            />
            <text
              x={left - 10}
              y={y + 4}
              textAnchor="end"
              fontSize="11"
              fill="currentColor"
              opacity="0.65"
            >
              {tick}
            </text>
          </g>
        );
      })}

      {[1, 2, 3, 4, 5, 6].map((n, index) => {
        const x = left + (index / 5) * plotWidth;
        const y = top + plotHeight - (values[index] / 36) * plotHeight;

        return (
          <g key={n}>
            <line
              x1={x}
              x2={x}
              y1={top}
              y2={top + plotHeight}
              stroke="currentColor"
              strokeOpacity="0.06"
            />
            <circle cx={x} cy={y} r="4.5" fill="#B42318" />
            <text
              x={x}
              y={y - 10}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="currentColor"
            >
              {values[index]}
            </text>
            <text
              x={x}
              y={top + plotHeight + 21}
              textAnchor="middle"
              fontSize="11"
              fill="currentColor"
              opacity="0.7"
            >
              {n}
            </text>
          </g>
        );
      })}

      <polyline
        points={points}
        fill="none"
        stroke="#B42318"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      <text
        x={left + plotWidth / 2}
        y="250"
        textAnchor="middle"
        fontSize="11"
        fill="currentColor"
        opacity="0.7"
      >
        n
      </text>

      <text
        x="13"
        y="15"
        fontSize="10"
        fill="currentColor"
        opacity="0.7"
      >
        n²
      </text>
    </svg>
  );
}

function FunctionComparisonGraph() {
  const width = 620;
  const height = 300;
  const left = 48;
  const right = 18;
  const top = 22;
  const bottom = 44;
  const xMin = -3;
  const xMax = 3;
  const yMin = -2;
  const yMax = 9;

  const px = (x: number) =>
    left + ((x - xMin) / (xMax - xMin)) * (width - left - right);

  const py = (y: number) =>
    top + ((yMax - y) / (yMax - yMin)) * (height - top - bottom);

  const makePath = (fn: (x: number) => number) =>
    Array.from({ length: 121 }, (_, i) => {
      const x = xMin + (i / 120) * (xMax - xMin);
      const y = fn(x);

      return `${i === 0 ? "M" : "L"} ${px(x).toFixed(2)} ${py(y).toFixed(2)}`;
    }).join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Comparison of linear, quadratic, and exponential functions"
      className="h-auto w-full"
    >
      {[-2, 0, 2, 4, 6, 8].map((y) => (
        <g key={y}>
          <line
            x1={left}
            x2={width - right}
            y1={py(y)}
            y2={py(y)}
            stroke="currentColor"
            strokeOpacity="0.1"
          />
          <text
            x={left - 9}
            y={py(y) + 4}
            textAnchor="end"
            fontSize="10"
            fill="currentColor"
            opacity="0.65"
          >
            {y}
          </text>
        </g>
      ))}

      {[-3, -2, -1, 0, 1, 2, 3].map((x) => (
        <g key={x}>
          <line
            x1={px(x)}
            x2={px(x)}
            y1={top}
            y2={height - bottom}
            stroke="currentColor"
            strokeOpacity="0.07"
          />
          <text
            x={px(x)}
            y={height - bottom + 19}
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            opacity="0.65"
          >
            {x}
          </text>
        </g>
      ))}

      <line
        x1={left}
        x2={width - right}
        y1={py(0)}
        y2={py(0)}
        stroke="currentColor"
        strokeOpacity="0.45"
      />

      <line
        x1={px(0)}
        x2={px(0)}
        y1={top}
        y2={height - bottom}
        stroke="currentColor"
        strokeOpacity="0.45"
      />

      <path
        d={makePath((x) => x + 1)}
        fill="none"
        stroke="#B42318"
        strokeWidth="2.5"
      />

      <path
        d={makePath((x) => x * x)}
        fill="none"
        stroke="#2563EB"
        strokeWidth="2.5"
      />

      <path
        d={makePath((x) => Math.pow(2, x))}
        fill="none"
        stroke="#64748B"
        strokeWidth="2.5"
      />

      <g fontSize="11" fill="currentColor">
        <line x1="72" x2="92" y1="278" y2="278" stroke="#B42318" strokeWidth="3" />
        <text x="98" y="282">Linear: y = x + 1</text>

        <line x1="250" x2="270" y1="278" y2="278" stroke="#2563EB" strokeWidth="3" />
        <text x="276" y="282">Quadratic: y = x²</text>

        <line x1="445" x2="465" y1="278" y2="278" stroke="#64748B" strokeWidth="3" />
        <text x="471" y="282">Exponential: y = 2ˣ</text>
      </g>
    </svg>
  );
}

function DifferenceTable() {
  const rows = [
    { label: "n", values: ["1", "2", "3", "4", "5", "6"] },
    { label: "n²", values: ["1", "4", "9", "16", "25", "36"] },
    { label: "1st difference", values: ["—", "3", "5", "7", "9", "11"] },
    { label: "2nd difference", values: ["—", "—", "2", "2", "2", "2"] },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[470px] border-collapse text-left text-xs sm:text-sm">
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.label}
              className="border-b border-slate-200 last:border-b-0 dark:border-white/10"
            >
              <th
                className={`py-3 pr-4 font-medium ${
                  i === 0
                    ? "text-[#B42318] dark:text-red-300"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {row.label}
              </th>

              {row.values.map((value, j) => (
                <td
                  key={`${row.label}-${j}`}
                  className={`px-3 py-3 text-center font-mono tabular-nums ${
                    i === 3 && j >= 2
                      ? "font-semibold text-[#B42318] dark:text-red-300"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);

  if (!post) notFound();

  return (
    <main className="min-h-screen bg-[#faf8f3] px-3 py-5 text-slate-800 dark:bg-[#171313] dark:text-slate-200 sm:px-6 sm:py-10">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden border border-[#e7e0d5] bg-[#faf8f3] px-5 pb-16 pt-7 shadow-[0_20px_70px_rgba(60,40,25,0.10)] before:absolute before:left-0 before:top-0 before:h-1 before:w-full before:bg-[#B42318] dark:border-red-950 dark:bg-[#1b1717] dark:shadow-[0_20px_70px_rgba(0,0,0,0.35)] sm:px-8 sm:pb-24 sm:pt-10 lg:px-12">
        <div className="flex items-center justify-between border-b border-slate-200 pb-5 dark:border-white/10">
          <Link
            href="/blog?embed=1"
            className="group inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-[#B42318] dark:text-slate-400 dark:hover:text-red-300"
          >
            <ArrowLeft
              size={15}
              className="transition-transform group-hover:-translate-x-1"
            />
            All articles
          </Link>

          <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400 sm:text-xs">
            <BookOpen size={14} />
            Research notes
          </span>
        </div>

        <header className="mx-auto max-w-[980px] pb-8 pt-10 sm:pt-14">
          <div className="mb-6 inline-flex items-center gap-2 border border-red-200 bg-red-50 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-red-800 dark:border-red-950 dark:bg-red-950/30 dark:text-red-300">
            <BookOpen size={14} />
            PDF DOCUMENT
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#B42318] dark:text-red-300">
              {post.tag}
            </span>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="text-slate-500 dark:text-slate-400">{post.date}</span>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <Clock3 size={13} />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-6 max-w-[920px] font-['Archivo',sans-serif] text-4xl font-normal leading-[1.06] tracking-tight text-slate-950 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Pattern Recognition: From Mathematics to Machine Intelligence
          </h1>

          <p className="mt-6 max-w-[760px] text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
            {post.description}
          </p>

          <div className="mt-7 flex items-center gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
            <div className="flex h-10 w-10 items-center justify-center border border-[#B42318]/30 bg-[#B42318]/5 text-xs font-bold text-[#B42318] dark:text-red-300">
              BB
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Bobby Balyan
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                AI/ML Engineer · Full Stack Builder
              </p>
            </div>
          </div>
        </header>

        <figure className="relative border-y border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/[0.03]">
          <Image
            src={post.image}
            alt="Conceptual illustration of pattern recognition and artificial intelligence"
            width={1200}
            height={675}
            priority
            sizes="(max-width: 768px) 100vw, 1240px"
            className="aspect-[16/8] w-full object-cover sm:aspect-[16/6.5]"
          />
          <figcaption className="border-t border-slate-200 px-4 py-3 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
            Patterns are structures that can be described, visualized, tested,
            and learned from data.
          </figcaption>
        </figure>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-16">
          <article className="min-w-0 space-y-12 text-[15px] leading-[1.9] text-slate-600 dark:text-slate-300 sm:text-base">
            <section className="space-y-5">
              <p className="text-lg leading-[1.85] text-slate-800 dark:text-slate-100 sm:text-xl">
                Before you finish reading a sentence, your brain is already
                using context to anticipate what might come next. A programmer
                spots a familiar bug in a log. A mathematician notices a
                sequence that follows a rule. A machine-learning model groups
                similar images together. These are different expressions of
                the same broad idea: recognizing structure in information.
              </p>

              <p>
                <strong className="font-semibold text-slate-900 dark:text-white">
                  Pattern recognition
                </strong>{" "}
                is the process of identifying recurring features,
                relationships, or regularities in observations. A pattern may
                be a repeated shape, a numerical relationship, a trend over
                time, a cluster of similar measurements, or a sequence of
                events. The central challenge is not simply to find something
                that repeats, but to determine whether that repetition is
                meaningful.
              </p>
            </section>

            <section className="space-y-5">
              <SectionHeading
                number="01"
                eyebrow="The foundation"
                title="What makes something a pattern?"
                id="definition"
              />

              <p>
                A pattern becomes useful when observations can be connected by
                a rule or shared structure. The rule may be exact, as in a
                mathematical sequence, or probabilistic, as in weather data or
                human behavior.
              </p>

              <div className="grid gap-0 border-y border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-slate-200 dark:border-white/10 dark:sm:divide-white/10">
                <div className="py-5 sm:pr-5">
                  <p className="font-mono text-xs text-[#B42318] dark:text-red-300">
                    01 / REPEAT
                  </p>
                  <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                    Recurring structure
                  </h3>
                  <p className="mt-2 text-sm leading-7">
                    A shape, event, or relationship appears more than once.
                  </p>
                </div>

                <div className="border-t border-slate-200 py-5 sm:border-t-0 sm:px-5 dark:border-white/10">
                  <p className="font-mono text-xs text-[#B42318] dark:text-red-300">
                    02 / RULE
                  </p>
                  <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                    A describable relationship
                  </h3>
                  <p className="mt-2 text-sm leading-7">
                    A rule explains how observations relate or change.
                  </p>
                </div>

                <div className="border-t border-slate-200 py-5 sm:border-t-0 sm:pl-5 dark:border-white/10">
                  <p className="font-mono text-xs text-[#B42318] dark:text-red-300">
                    03 / TEST
                  </p>
                  <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                    Evidence beyond examples
                  </h3>
                  <p className="mt-2 text-sm leading-7">
                    The relationship remains useful when new observations
                    arrive.
                  </p>
                </div>
              </div>

              <p>
                That third step is essential. With enough imagination, we can
                invent a rule to fit almost any small set of observations.
                Strong pattern recognition combines observation with
                verification.
              </p>
            </section>

            <section className="space-y-5">
              <SectionHeading
                number="02"
                eyebrow="Mathematical thinking"
                title="Pattern recognition in mathematics"
                id="mathematics"
              />

              <p>
                Mathematics gives us a precise language for describing
                patterns. Instead of relying only on intuition, we can write
                a rule, calculate what it predicts, and test it against
                additional values.
              </p>

              <h3 className="pt-2 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                Example A — square numbers
              </h3>

              <p>
                Consider the sequence 1, 4, 9, 16, 25, 36. These values are
                generated by squaring each positive integer:
              </p>

              <div className="border-l-2 border-[#B42318] bg-[#B42318]/[0.045] px-5 py-4 dark:bg-red-400/[0.06]">
                <p className="font-mono text-sm text-[#B42318] dark:text-red-300 sm:text-base">
                  aₙ = n²
                </p>
                <p className="mt-2 text-sm leading-7">
                  For n = 1, 2, 3, …, the outputs are 1, 4, 9, … The rule
                  predicts the next value, 49, because 7² = 49.
                </p>
              </div>

              <figure className="border border-slate-200 p-4 dark:border-white/15 sm:p-6">
                <div className="mb-4">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    A sequence becomes a curve
                  </p>
                  <p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">
                    Square numbers plotted against their position n
                  </p>
                </div>
                <SequenceGraph />
                <FigureCaption number="1">
                  Illustrative plot of the rule aₙ = n². The curve rises faster
                  as n increases, unlike a sequence with a constant first
                  difference.
                </FigureCaption>
              </figure>

              <h3 className="pt-3 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                Example B — finite differences
              </h3>

              <p>
                One way to identify a sequence is to subtract neighboring
                values. For square numbers, the first differences are 3, 5, 7,
                9, 11. Those differences are not constant, but their own
                differences are all 2.
              </p>

              <div className="border border-slate-200 p-3 dark:border-white/15 sm:p-5">
                <DifferenceTable />
              </div>

              <p>
                For a sequence generated by a quadratic polynomial, the second
                finite differences are constant when terms are equally spaced.
                A constant first difference points to a linear sequence;
                constant second differences suggest a quadratic rule. This is
                a useful clue, not a guarantee for every arbitrary dataset.
              </p>

              <h3 className="pt-3 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                Three common growth patterns
              </h3>

              <p>
                Linear, quadratic, and exponential functions can all increase,
                but they do so in different ways. Recognizing the difference
                matters when modeling population growth, algorithm costs,
                finance, or physical measurements.
              </p>

              <figure className="border border-slate-200 p-4 dark:border-white/15 sm:p-6">
                <div className="mb-4">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Compare the shape, not just the values
                  </p>
                  <p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">
                    Illustrative functions over the same x-range
                  </p>
                </div>
                <FunctionComparisonGraph />
                <FigureCaption number="2">
                  The lines represent y = x + 1, y = x², and y = 2ˣ. Their
                  shapes differ because the rules encode different kinds of
                  change; the displayed range is chosen for illustration.
                </FigureCaption>
              </figure>

              <div className="space-y-3">
                <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-b border-slate-200 pb-3 dark:border-white/10">
                  <p className="font-mono text-xs text-[#B42318] dark:text-red-300">
                    Linear
                  </p>
                  <p className="text-sm leading-7">
                    Adds a constant amount over equal steps. Example: y = 2x +
                    1.
                  </p>
                </div>

                <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-b border-slate-200 pb-3 dark:border-white/10">
                  <p className="font-mono text-xs text-[#B42318] dark:text-red-300">
                    Quadratic
                  </p>
                  <p className="text-sm leading-7">
                    Has a squared term and often produces a parabolic curve.
                    Example: y = x².
                  </p>
                </div>

                <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-b border-slate-200 pb-3 dark:border-white/10">
                  <p className="font-mono text-xs text-[#B42318] dark:text-red-300">
                    Exponential
                  </p>
                  <p className="text-sm leading-7">
                    Changes by a constant multiplicative factor per step.
                    Example: y = 2ˣ.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-5">
              <SectionHeading
                number="03"
                eyebrow="Visual analysis"
                title="Reading patterns in graphs"
                id="graphs"
              />

              <p>
                Graphs help us see relationships that are difficult to notice
                in a table. Before fitting a model, inspect the axes, units,
                scale, spread, and unusual points. Then ask what shape the data
                appears to follow.
              </p>

              <div className="grid gap-0 border-y border-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-slate-200 dark:border-white/10 dark:sm:divide-white/10">
                <div className="py-5 sm:pr-5">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Trend
                  </h3>
                  <p className="mt-2 text-sm leading-7">
                    A broad direction across observations, such as a steady
                    rise or a decline over time.
                  </p>
                </div>

                <div className="border-t border-slate-200 py-5 sm:border-t-0 sm:pl-5 dark:border-white/10">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Cluster
                  </h3>
                  <p className="mt-2 text-sm leading-7">
                    A group of points that are more similar to one another
                    than to the rest of the data.
                  </p>
                </div>

                <div className="border-t border-slate-200 py-5 sm:pr-5 dark:border-white/10">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Outlier
                  </h3>
                  <p className="mt-2 text-sm leading-7">
                    An observation far from the general pattern. It may be an
                    error or a meaningful rare event.
                  </p>
                </div>

                <div className="border-t border-slate-200 py-5 sm:pl-5 dark:border-white/10">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Periodic behavior
                  </h3>
                  <p className="mt-2 text-sm leading-7">
                    A pattern that repeats at regular intervals, as with daily
                    or seasonal cycles.
                  </p>
                </div>
              </div>

              <p>
                A graph is a starting point, not proof. A rising curve may be
                explained by time, a hidden variable, a sampling choice, or a
                genuine causal process. The shape alone cannot tell us which
                explanation is correct.
              </p>
            </section>

            <section className="space-y-5">
              <SectionHeading
                number="04"
                eyebrow="Machine learning"
                title="How machines learn patterns"
                id="machine-learning"
              />

              <p>
                In machine learning, observations are represented as features.
                An image might be encoded as pixel values or learned visual
                representations; a transaction may include amount, time,
                location, and merchant category; a text sample may be
                represented through tokens or embeddings.
              </p>

              <p>
                A model uses examples to learn a mapping from inputs to
                outputs, or a structure within the inputs. Different methods
                recognize different kinds of patterns:
              </p>

              <div className="border-t border-slate-200 dark:border-white/10">
                {[
                  {
                    name: "Classification",
                    text: "Learns to assign examples to categories, such as identifying whether an email is spam.",
                  },
                  {
                    name: "Regression",
                    text: "Learns a numerical relationship, such as estimating a house price from its features.",
                  },
                  {
                    name: "Clustering",
                    text: "Groups similar observations without requiring predefined labels.",
                  },
                  {
                    name: "Computer vision",
                    text: "Learns visual structures such as edges, textures, shapes, and objects.",
                  },
                  {
                    name: "Time-series analysis",
                    text: "Studies trends, cycles, and dependencies across observations ordered in time.",
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="grid grid-cols-[125px_minmax(0,1fr)] gap-4 border-b border-slate-200 py-4 dark:border-white/10 sm:grid-cols-[155px_minmax(0,1fr)]"
                  >
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-sm leading-7">{item.text}</p>
                  </div>
                ))}
              </div>

              <p>
                The important distinction is that a model does not
                automatically understand a pattern the way a person might. It
                optimizes a mathematical objective based on the training data.
                If the data contains shortcuts, bias, leakage, or accidental
                correlations, the model can learn those too.
              </p>
            </section>

            <section className="space-y-5">
              <SectionHeading
                number="05"
                eyebrow="Engineering practice"
                title="A practical workflow for finding patterns"
                id="workflow"
              />

              <p>
                A repeatable process helps turn an interesting observation
                into a defensible result.
              </p>

              <ol className="space-y-0 border-t border-slate-200 dark:border-white/10">
                {[
                  [
                    "Observe",
                    "Start with the question and inspect the raw data before choosing a model.",
                  ],
                  [
                    "Visualize",
                    "Use plots, tables, and summaries to discover possible trends, clusters, and anomalies.",
                  ],
                  [
                    "Form a hypothesis",
                    "Write down the rule or relationship you believe might explain the observations.",
                  ],
                  [
                    "Test",
                    "Check the hypothesis with appropriate statistics, a baseline, or a held-out sample.",
                  ],
                  [
                    "Validate",
                    "Evaluate on unseen data and examine whether the result holds across relevant groups.",
                  ],
                  [
                    "Communicate",
                    "Explain the evidence, assumptions, uncertainty, and limitations—not just the headline score.",
                  ],
                ].map(([title, text], index) => (
                  <li
                    key={title}
                    className="grid grid-cols-[42px_minmax(0,1fr)] gap-4 border-b border-slate-200 py-4 dark:border-white/10 sm:grid-cols-[54px_minmax(0,1fr)] sm:py-5"
                  >
                    <span className="font-mono text-xs text-[#B42318] dark:text-red-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm leading-7">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-5">
              <SectionHeading
                number="06"
                eyebrow="Critical thinking"
                title="When pattern recognition misleads"
                id="false-patterns"
              />

              <p>
                Human intuition and machine-learning models can both find
                patterns that do not generalize. A small dataset may contain
                coincidences; a complex model may memorize noise; and a biased
                sample may hide important cases.
              </p>

              <div className="border-l-2 border-amber-500 bg-amber-50/70 px-5 py-4 dark:bg-amber-400/[0.05]">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Correlation is not automatically causation.
                </p>
                <p className="mt-2 text-sm leading-7">
                  Two variables can move together because one influences the
                  other, because a third variable influences both, or because
                  the relationship is coincidental. A graph or high model
                  score alone does not establish the cause.
                </p>
              </div>

              <p>
                Overfitting is a related machine-learning failure: a model
                performs well on the examples it has seen but poorly on new
                ones. Separating training and test data, checking for data
                leakage, comparing against simple baselines, and testing on
                independent samples help reveal this problem.
              </p>

              <p>
                There is also a mathematical caution: a finite number of terms
                rarely determines a unique sequence rule. The values 2, 4, 6
                could continue as 8, 10, 12—or follow a more complicated rule
                that matches the first three values and then diverges.
                Additional assumptions and evidence are needed to choose
                between explanations.
              </p>
            </section>

            <section className="space-y-5">
              <SectionHeading
                number="07"
                eyebrow="Conclusion"
                title="The goal is a pattern that survives testing"
                id="takeaways"
              />

              <p>
                Pattern recognition links mathematical reasoning, scientific
                observation, and artificial intelligence. Mathematics helps
                express a proposed pattern precisely; visualization makes
                structure easier to inspect; and machine learning scales
                pattern-finding to large, complex datasets.
              </p>

              <p>
                But discovering a pattern is only the beginning. The strongest
                conclusions come from asking why the pattern might exist,
                testing it on new observations, and being honest about
                uncertainty. A useful pattern should explain more than the
                examples that first inspired it.
              </p>

              <div className="border-y border-[#B42318]/30 py-6 dark:border-red-300/25">
                <div className="flex items-center gap-3">
                  <Sigma
                    size={19}
                    className="text-[#B42318] dark:text-red-300"
                  />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B42318] dark:text-red-300">
                    The central idea
                  </p>
                </div>

                <p className="mt-3 font-['Archivo',sans-serif] text-2xl leading-snug text-slate-950 dark:text-white sm:text-3xl">
                  Notice the structure. Express the rule. Test the prediction.
                </p>
              </div>
            </section>

            <div className="border-t border-slate-200 pt-6 dark:border-white/10">
              <div className="flex items-start gap-3 border border-slate-200 p-4 dark:border-white/10 sm:p-5">
                <Sparkles
                  size={18}
                  className="mt-0.5 shrink-0 text-[#B42318] dark:text-red-300"
                />
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                  The graphs and number sequences in this article are
                  illustrative teaching examples, not results from a research
                  experiment or an external dataset.
                </p>
              </div>
            </div>
          </article>

          <aside className="lg:sticky lg:top-8 lg:self-start">
            <div className="border-t-2 border-[#B42318] pt-4 dark:border-red-400">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B42318] dark:text-red-300">
                In this article
              </p>

              <nav className="mt-4">
                {articleSections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="grid grid-cols-[22px_minmax(0,1fr)] gap-2 border-b border-slate-200 py-3 text-xs leading-5 text-slate-500 transition hover:text-[#B42318] dark:border-white/10 dark:text-slate-400 dark:hover:text-red-300"
                  >
                    <span className="font-mono text-[10px] text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{section.label}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-6 border-t border-slate-200 pt-4 dark:border-white/10">
                <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">
                  A reading note on mathematics, data, and intelligent systems.
                </p>
              </div>
            </div>
          </aside>
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
          <Link
            href="/blog?embed=1"
            className="group inline-flex items-center gap-3 border border-slate-200 px-4 py-3 transition hover:border-[#B42318]/50 hover:bg-[#B42318]/[0.04] dark:border-white/10 dark:hover:bg-white/[0.04]"
          >
            <span className="flex h-8 w-8 items-center justify-center bg-[#B42318]/[0.08] text-[#B42318] dark:text-red-300">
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
              className="ml-2 text-slate-400 transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/blog?embed=1"
            className="inline-flex items-center gap-1.5 py-2 text-xs font-medium text-slate-500 transition hover:text-[#B42318] dark:hover:text-red-300"
          >
            More articles <ArrowUpRight size={14} />
          </Link>
        </footer>
      </div>
    </main>
  );
}
