
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  ChartNoAxesCombined,
  Database,
  ExternalLink,
  FlaskConical,
  Github,
  Microscope,
  ShieldAlert,
} from "lucide-react";

const sections = [
  { id: "abstract", label: "Abstract" },
  { id: "motivation", label: "Research motivation" },
  { id: "methodology", label: "Methodology" },
  { id: "results", label: "Experimental results" },
  { id: "explainability", label: "SHAP explainability" },
  { id: "limitations", label: "Limitations" },
  { id: "conclusion", label: "Conclusion" },
  { id: "references", label: "References" },
];

const models = [
  { name: "Logistic Regression", value: 88.82 },
  { name: "Random Forest", value: 99.39 },
  { name: "Gradient Boosting", value: 99.48 },
];

const featureImportance = [
  { name: "Screen-to-Sleep Ratio", value: 0.147 },
  { name: "Stress Level", value: 0.124 },
  { name: "Daily Phone Hours", value: 0.103 },
  { name: "Sleep Hours", value: 0.101 },
  { name: "Social Media Hours", value: 0.062 },
  { name: "Total Screen Time", value: 0.049 },
  { name: "Productivity-Stress Gap", value: 0.046 },
  { name: "Weekend Screen Time", value: 0.044 },
];

const methodology = [
  {
    title: "Dataset preparation",
    text: "The project describes 50,000 user records containing demographic, occupational, device, and behavioral variables. User_ID is excluded from model inputs.",
  },
  {
    title: "Rule-based label construction",
    text: "A weighted behavioral score is calculated from predefined thresholds. Records with a total score of five or more receive the Is_Addicted label.",
  },
  {
    title: "Feature engineering",
    text: "Four additional features are derived: Screen-to-Sleep Ratio, Social Media Ratio, Productivity-Stress Gap, and Total Screen Time.",
  },
  {
    title: "Preprocessing and data split",
    text: "Categorical inputs are label-encoded. The reported workflow uses an 80/20 stratified train-test split with random_state 42.",
  },
  {
    title: "Model training",
    text: "Logistic Regression serves as a baseline, alongside Random Forest with 100 trees and Gradient Boosting with 100 estimators.",
  },
  {
    title: "Model interpretation",
    text: "TreeExplainer is used to calculate SHAP values for a sample of 1,000 test records from the Random Forest model.",
  },
];

const references = [
  {
    title: "Development and Validation of a Smartphone Addiction Scale",
    authors: "Kwon et al., 2013",
    href: "https://doi.org/10.1371/journal.pone.0056936",
  },
  {
    title: "A Unified Approach to Interpreting Model Predictions",
    authors: "Lundberg and Lee, 2017",
    href: "https://arxiv.org/abs/1705.07874",
  },
  {
    title: "Random Forests",
    authors: "Breiman, 2001",
    href: "https://doi.org/10.1023/A:1010933404324",
  },
  {
    title: "Greedy Function Approximation: A Gradient Boosting Machine",
    authors: "Friedman, 2001",
    href: "https://doi.org/10.1214/aos/1013203451",
  },
  {
    title:
      "Increases in Depressive Symptoms and Links to Increased New Media Screen Time",
    authors: "Twenge et al., 2018",
    href: "https://doi.org/10.1177/2167702617723376",
  },
];

const sourceUrl =
  "https://github.com/aimlwithbobbybalyan/Digital-Addiction-Detection";

function Eyebrow({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B42318] dark:text-red-400 sm:text-xs">
      {children}
    </p>
  );
}

function SectionHeading({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-7 sm:mb-9">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs text-[#B42318] dark:text-red-400">
          {number}
        </span>
        <Eyebrow>{label}</Eyebrow>
      </div>

      <h2 className="font-['Archivo',sans-serif] text-3xl font-normal leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </header>
  );
}

function FigureCaption({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-6 text-slate-500 dark:border-white/10 dark:text-slate-400 sm:text-sm">
      <span className="mr-2 font-semibold text-slate-800 dark:text-slate-200">
        Figure {number}.
      </span>
      {children}
    </p>
  );
}

function Metric({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="border-l-2 border-[#B42318]
 py-1 pl-4 dark:border-red-400">
      <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-1 font-['Archivo',sans-serif] text-3xl text-slate-950 dark:text-white sm:text-4xl">
        {value}
      </p>
      <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
        {detail}
      </p>
    </div>
  );
}

function AccuracyChart() {
  const chartWidth = 620;
  const chartHeight = 245;
  const left = 175;
  const right = 52;
  const usableWidth = chartWidth - left - right;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Classification accuracy
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Reported test-set results
          </p>
        </div>

        <span className="border border-red-700/30 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-red-800 dark:border-red-400/30 dark:text-red-300">
          Scale: 0–100%
        </span>
      </div>

      <div className="w-full">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          role="img"
          aria-label="Horizontal bar chart comparing reported accuracy: Logistic Regression 88.82 percent, Random Forest 99.39 percent, Gradient Boosting 99.48 percent."
          className="h-auto w-full overflow-visible"
        >
          {[0, 25, 50, 75, 100].map((tick) => {
            const x = left + (tick / 100) * usableWidth;

            return (
              <g key={tick}>
                <line
                  x1={x}
                  y1="26"
                  x2={x}
                  y2="195"
                  stroke="currentColor"
                  strokeOpacity="0.12"
                  strokeDasharray="3 5"
                />
                <text
                  x={x}
                  y="218"
                  textAnchor="middle"
                  fontSize="11"
                  fill="currentColor"
                  opacity="0.65"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {models.map((model, index) => {
            const y = 43 + index * 55;
            const width = (model.value / 100) * usableWidth;

            return (
              <g key={model.name}>
                <text
                  x={left - 12}
                  y={y + 16}
                  textAnchor="end"
                  fontSize="12"
                  fill="currentColor"
                >
                  {model.name}
                </text>

                <rect
                  x={left}
                  y={y}
                  width={usableWidth}
                  height="21"
                  fill="currentColor"
                  opacity="0.055"
                />

                <rect
                  x={left}
                  y={y}
                  width={width}
                  height="21"
                  fill="#059669"
                  opacity={index === 0 ? 0.55 : 0.92}
                />

                <text
                  x={Math.min(left + width + 8, chartWidth - 2)}
                  y={y + 15}
                  fontSize="11"
                  textAnchor={
                    left + width + 42 > chartWidth ? "end" : "start"
                  }
                  fill="currentColor"
                  fontWeight="600"
                >
                  {model.value.toFixed(2)}%
                </text>
              </g>
            );
          })}

          <text
            x={left + usableWidth / 2}
            y="241"
            textAnchor="middle"
            fontSize="10"
            fill="currentColor"
            opacity="0.6"
          >
            Accuracy in percent
          </text>
        </svg>
      </div>

      <FigureCaption number="1">
        Comparison of the three classifiers using the accuracy figures reported
        in the project. High accuracy should be interpreted in light of the
        rule-generated target labels and does not establish clinical validity.
      </FigureCaption>
    </div>
  );
}

function FeatureChart() {
  const maxValue = Math.max(...featureImportance.map((item) => item.value));

  return (
    <div>
      <div className="mb-6">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          Global feature importance
        </p>
        <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
          Mean absolute SHAP values for the reported Random Forest analysis
        </p>
      </div>

      <div className="space-y-5">
        {featureImportance.map((feature, index) => (
          <div key={feature.name}>
            <div className="mb-2 flex items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-3">
                <span className="pt-0.5 font-mono text-[10px] text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-xs leading-5 text-slate-700 dark:text-slate-300 sm:text-sm">
                  {feature.name}
                </span>
              </div>

              <span className="shrink-0 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
                {feature.value.toFixed(3)}
              </span>
            </div>

            <div className="ml-7 h-2 w-[calc(100%-1.75rem)] bg-slate-100 dark:bg-white/[0.07]">
              <div
                className="h-full bg-[#2563EB]
 dark:bg-red-400"
                style={{
                  width: `${(feature.value / maxValue) * 100}%`,
                  opacity: Math.max(0.55, 1 - index * 0.045),
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <FigureCaption number="2">
        Feature importance values transcribed from the reported analysis and
        scaled visually against the largest listed value. These values describe
        model attribution, not causal effects.
      </FigureCaption>
    </div>
  );
}

export default function SmartphoneAddictionResearchPage() {
  return (
    <main className="min-h-screen bg-[#faf8f3] px-3 py-5 text-slate-800 dark:bg-[#171313] dark:text-slate-200 sm:px-6 sm:py-10">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden border border-[#e7e0d5] bg-[#faf8f3] px-5 pb-16 pt-7 shadow-[0_20px_70px_rgba(60,40,25,0.10)] before:absolute before:left-0 before:top-0 before:h-1 before:w-full before:bg-[#B42318] dark:border-red-950 dark:bg-[#1b1717] dark:shadow-[0_20px_70px_rgba(0,0,0,0.35)] sm:px-8 sm:pb-24 sm:pt-10 lg:px-12">
        <div className="mb-6 mt-2 inline-flex items-center gap-2 border border-red-200 bg-red-50 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-red-800 dark:border-red-950 dark:bg-red-950/30 dark:text-red-300">
          <BookOpen size={14} />
          PDF DOCUMENT
        </div>        <Link
          href="/blog?embed=1"
          className="group inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-[#B42318] dark:text-slate-400 dark:hover:text-red-400"
        >
          <ArrowLeft
            size={15}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to research and writing
        </Link>

        {/* Publication header */}
        <header className="mt-9 border-y border-slate-300 py-7 dark:border-white/15 sm:mt-12 sm:py-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Eyebrow>Research / Artificial Intelligence</Eyebrow>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              Machine Learning · Explainable AI
            </span>
          </div>

          <h1 className="mt-7 max-w-5xl font-['Archivo',sans-serif] text-4xl font-normal leading-[1.08] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-7xl">
            Smartphone Addiction Detection Using Random Forest and SHAP
            Explainability
          </h1>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base sm:leading-8">
            An investigation into behavioral smartphone usage patterns,
            supervised classification, and explainable machine learning, with
            an emphasis on interpreting model predictions responsibly.
          </p>

          <div className="mt-8 grid gap-6 border-t border-slate-200 pt-6 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Eyebrow>Authors</Eyebrow>
              <p className="mt-2 text-sm font-medium text-slate-950 dark:text-white">
                Bobby · Yogesh
              </p>
              <p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">
                B.Tech, Computer Science Engineering
              </p>
            </div>

            <div>
              <Eyebrow>Institution</Eyebrow>
              <p className="mt-2 text-sm font-medium text-slate-950 dark:text-white">
                CT Group of Institutions
              </p>
              <p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">
                Jalandhar, Punjab, India
              </p>
            </div>

            <div>
              <Eyebrow>Research guidance</Eyebrow>
              <p className="mt-2 text-sm font-medium text-slate-950 dark:text-white">
                Dr. Ankita Gupta
              </p>
              <p className="mt-1 text-xs leading-6 text-slate-500 dark:text-slate-400">
                Project supervisor
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#B42318]
 px-5 py-3 text-xs font-medium text-white transition hover:bg-red-800 dark:bg-[#2563EB]
 dark:hover:bg-red-500"
            >
              <Github size={16} />
              View source code
              <ArrowUpRight size={15} />
            </a>

            <a
              href="#abstract"
              className="inline-flex items-center gap-2 border border-slate-300 px-5 py-3 text-xs font-medium text-slate-700 transition hover:border-red-700 hover:text-[#B42318] dark:border-white/20 dark:text-slate-300 dark:hover:border-red-400 dark:hover:text-red-400"
            >
              <BookOpen size={16} />
              Read the paper
            </a>
          </div>
        </header>

        {/* Research metadata strip */}
        <div className="grid grid-cols-2 border-b border-slate-200 dark:border-white/10 sm:grid-cols-4">
          {[
            { label: "Dataset", value: "50,000 records" },
            { label: "Input features", value: "16 reported" },
            { label: "Classifiers", value: "03 evaluated" },
            { label: "Interpretability", value: "SHAP" },
          ].map((item, index) => (
            <div
              key={item.label}
              className={`py-5 pr-3 ${
                index > 0
                  ? "border-l border-slate-200 pl-4 dark:border-white/10 sm:pl-6"
                  : ""
              }`}
            >
              <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                {item.label}
              </p>
              <p className="mt-2 font-['Archivo',sans-serif] text-lg text-slate-900 dark:text-white sm:text-xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Article and table of contents */}
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_230px] lg:gap-16">
          <article className="min-w-0 space-y-16 sm:space-y-20">
            {/* Abstract */}
            <section id="abstract" className="scroll-mt-8">
              <SectionHeading
                number="01"
                label="Abstract"
                title="Research overview"
              />

              <div className="max-w-3xl space-y-5 text-sm leading-8 text-slate-600 dark:text-slate-300 sm:text-base">
                <p>
                  Smartphones are deeply integrated into everyday life, but
                  some usage patterns may indicate difficulty controlling
                  phone use. This project investigates a machine learning
                  approach to classifying behavioral patterns associated with
                  problematic smartphone use using a dataset described as
                  containing 50,000 user records.
                </p>

                <p>
                  The workflow constructs a target label using weighted
                  behavioral rules, derives additional features, and compares
                  Logistic Regression, Random Forest, and Gradient Boosting.
                  SHAP is then used to examine the contribution of individual
                  features to model predictions. In the reported analysis,
                  Screen-to-Sleep Ratio has the highest mean absolute SHAP
                  value.
                </p>
              </div>

              <div className="mt-8 border-l-2 border-[#B42318]
 bg-red-50/60 px-5 py-5 dark:border-red-400 dark:bg-red-400/[0.06] sm:px-6">
                <Eyebrow>Keywords</Eyebrow>
                <p className="mt-3 text-xs leading-7 text-slate-700 dark:text-slate-300 sm:text-sm">
                  Digital wellness · Smartphone usage · Random Forest ·
                  Gradient Boosting · SHAP · Feature engineering ·
                  Explainable AI
                </p>
              </div>
            </section>

            {/* Motivation */}
            <section id="motivation" className="scroll-mt-8">
              <SectionHeading
                number="02"
                label="Research motivation"
                title="Understanding behavior beyond screen time"
                description="Total screen time alone does not fully describe a person's relationship with a smartphone."
              />

              <div className="max-w-3xl space-y-5 text-sm leading-8 text-slate-600 dark:text-slate-300 sm:text-base">
                <p>
                  Heavy smartphone use and problematic use are not necessarily
                  the same. Behavioral patterns involving sleep, stress,
                  productivity, and social media may provide additional context
                  for studying phone habits.
                </p>

                <p>
                  This project explores whether these signals can be combined
                  into a classification pipeline and whether explainability
                  methods can make the resulting predictions easier to
                  interpret.
                </p>
              </div>

              <div className="mt-8 grid gap-0 border-y border-slate-200 dark:border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-slate-200 dark:sm:divide-white/10">
                {[
                  {
                    number: "A",
                    title: "Behavioral signals",
                    text: "Study phone use alongside sleep, stress, and productivity.",
                  },
                  {
                    number: "B",
                    title: "Feature engineering",
                    text: "Represent relationships between measurements, not just isolated values.",
                  },
                  {
                    number: "C",
                    title: "Interpretability",
                    text: "Explore which input features influence model predictions.",
                  },
                ].map((item) => (
                  <div
                    key={item.number}
                    className="border-b border-slate-200 py-5 last:border-b-0 dark:border-white/10 sm:border-b-0 sm:px-4 sm:first:pl-0 sm:last:pr-0"
                  >
                    <span className="font-mono text-xs text-[#B42318] dark:text-red-400">
                      {item.number}
                    </span>
                    <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Methodology */}
            <section id="methodology" className="scroll-mt-8">
              <SectionHeading
                number="03"
                label="Methodology"
                title="From raw data to model interpretation"
                description="The reported workflow combines label construction, feature engineering, preprocessing, model training, and explainability."
              />

              <div className="border-t border-slate-200 dark:border-white/10">
                {methodology.map((item, index) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-[42px_minmax(0,1fr)] gap-4 border-b border-slate-200 py-5 dark:border-white/10 sm:grid-cols-[55px_minmax(0,1fr)] sm:gap-5 sm:py-6"
                  >
                    <span className="pt-1 font-mono text-xs text-[#B42318] dark:text-red-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3 className="text-sm font-semibold text-slate-950 dark:text-white sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-7 text-slate-600 dark:text-slate-400 sm:text-sm">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border border-slate-200 p-5 dark:border-white/15 sm:p-7">
                <div className="flex items-center gap-2">
                  <FlaskConical
                    size={17}
                    className="text-[#B42318] dark:text-red-400"
                  />
                  <Eyebrow>Derived feature</Eyebrow>
                </div>

                <h3 className="mt-4 font-['Archivo',sans-serif] text-2xl text-slate-950 dark:text-white">
                  Screen-to-Sleep Ratio
                </h3>

                <div className="mt-5 border-y border-slate-200 bg-slate-50 px-4 py-5 font-mono text-xs text-red-800 dark:border-white/10 dark:bg-white/[0.035] dark:text-red-300 sm:text-sm">
                  Daily_Phone_Hours / Sleep_Hours
                </div>

                <p className="mt-4 text-xs leading-7 text-slate-600 dark:text-slate-400 sm:text-sm">
                  This feature represents the relationship between daily phone
                  use and sleep duration. It is an engineered model input, not
                  a validated clinical diagnostic threshold. Records with
                  zero or missing sleep duration also require appropriate
                  handling during feature construction.
                </p>
              </div>
            </section>

            {/* Results */}
            <section id="results" className="scroll-mt-8">
              <SectionHeading
                number="04"
                label="Experimental results"
                title="Comparing the classifiers"
                description="The figures below reproduce the accuracy values reported in the supplied project code."
              />

              <div className="grid gap-8 border-y border-slate-200 py-7 dark:border-white/10 sm:grid-cols-2 sm:gap-6">
                <Metric
                  label="Random Forest accuracy"
                  value="99.39%"
                  detail="Reported classification accuracy"
                />
                <Metric
                  label="Gradient Boosting accuracy"
                  value="99.48%"
                  detail="Highest reported accuracy among the three models"
                />
              </div>

              <figure className="mt-9 border border-slate-200 p-4 dark:border-white/15 sm:p-7">
                <AccuracyChart />
              </figure>

              <div className="mt-7 flex items-start gap-4 border-l-2 border-amber-500 bg-amber-50/70 p-5 dark:bg-amber-400/[0.05] sm:p-6">
                <ShieldAlert
                  size={20}
                  className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-400"
                />

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Interpretation and evaluation caveat
                  </h3>
                  <p className="mt-2 text-xs leading-7 text-slate-600 dark:text-slate-400 sm:text-sm">
                    The target labels were generated from behavioral scoring
                    rules. Tree-based models may learn patterns closely related
                    to those rules, resulting in very high accuracy. These
                    figures alone do not establish clinical validity,
                    diagnostic accuracy, or generalization to independently
                    labeled populations.
                  </p>
                </div>
              </div>
            </section>

            {/* Explainability */}
            <section id="explainability" className="scroll-mt-8">
              <SectionHeading
                number="05"
                label="Explainable AI"
                title="What influenced the predictions?"
                description="SHAP values provide a framework for examining how model inputs contribute to individual predictions and global model behavior."
              />

              <figure className="border border-slate-200 p-4 dark:border-white/15 sm:p-7">
                <FeatureChart />
              </figure>

              <div className="mt-7 max-w-3xl space-y-5 text-sm leading-8 text-slate-600 dark:text-slate-300">
                <p>
                  In the reported analysis, Screen-to-Sleep Ratio ranks first,
                  followed by Stress Level, Daily Phone Hours, and Sleep Hours.
                  This indicates that the first feature has the largest mean
                  absolute SHAP value among the features listed.
                </p>

                <p>
                  Mean absolute SHAP values summarize the magnitude of feature
                  contributions, not their direction. A larger value does not
                  establish that a feature causes problematic smartphone use,
                  nor does it validate the target labels.
                </p>
              </div>
            </section>

            {/* Limitations */}
            <section id="limitations" className="scroll-mt-8">
              <SectionHeading
                number="06"
                label="Critical evaluation"
                title="Limitations and responsible use"
                description="The reported performance must be considered alongside the data-generation process and evaluation design."
              />

              <div className="border-t border-slate-200 dark:border-white/10">
                {[
                  {
                    title: "Rule-generated target labels",
                    text: "The target is derived from a weighted behavioral score rather than independently verified clinical diagnoses. The models may reproduce the scoring rules used to create the labels.",
                  },
                  {
                    title: "Independent validation",
                    text: "Evaluation on independently labeled data is necessary to determine whether the observed performance generalizes beyond the target-generation rules.",
                  },
                  {
                    title: "Measurement quality",
                    text: "Self-reported stress and productivity measurements may contain recall and reporting bias. The supplied page does not establish independent verification of these measures.",
                  },
                  {
                    title: "Temporal and population generalization",
                    text: "The reported workflow does not by itself demonstrate that the model generalizes across different populations or captures changes in behavior over time.",
                  },
                  {
                    title: "Evaluation transparency",
                    text: "Accuracy should be accompanied by confusion matrices, precision, recall, F1-score, class distributions, and leakage checks for a more complete assessment.",
                  },
                ].map((item, index) => (
                  <div
                    key={item.title}
                    className="grid grid-cols-[34px_minmax(0,1fr)] gap-4 border-b border-slate-200 py-5 dark:border-white/10 sm:grid-cols-[42px_minmax(0,1fr)] sm:py-6"
                  >
                    <span className="font-mono text-xs text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-7 text-slate-600 dark:text-slate-400 sm:text-sm">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Conclusion */}
            <section id="conclusion" className="scroll-mt-8">
              <SectionHeading
                number="07"
                label="Conclusion"
                title="Prediction is only part of the story"
              />

              <div className="max-w-3xl space-y-5 text-sm leading-8 text-slate-600 dark:text-slate-300 sm:text-base">
                <p>
                  This project brings together behavioral feature engineering,
                  supervised classification, and SHAP-based interpretation in
                  a single machine learning workflow. The reported analysis
                  identifies Screen-to-Sleep Ratio as the leading feature by
                  mean absolute SHAP value in the Random Forest model.
                </p>

                <p>
                  The next important step is independent evaluation using
                  appropriately labeled data, additional performance metrics,
                  and rigorous leakage checks. Such evaluation would help
                  determine whether the observed patterns generalize beyond
                  the rules used to construct the target variable.
                </p>
              </div>

              <div className="mt-9 border-y border-red-700/40 py-7 dark:border-red-400/30 sm:py-9">
                <div className="flex items-center gap-3">
                  <Code2Icon />
                  <Eyebrow>Project implementation</Eyebrow>
                </div>

                <h3 className="mt-4 font-['Archivo',sans-serif] text-3xl text-slate-950 dark:text-white sm:text-4xl">
                  Digital Addiction Detection
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Explore the implementation, project files, and model
                  workflow in the source repository.
                </p>

                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border border-red-700 px-5 py-3 text-xs font-medium text-red-800 transition hover:bg-[#B42318]
 hover:text-white dark:border-red-400 dark:text-red-300 dark:hover:bg-red-400 dark:hover:text-slate-950"
                >
                  <Github size={16} />
                  Explore source code
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </section>

            {/* References */}
            <section id="references" className="scroll-mt-8">
              <SectionHeading
                number="08"
                label="Bibliography"
                title="References and further reading"
                description="Selected publications relevant to smartphone-use assessment, ensemble learning, and explainable machine learning."
              />

              <div className="border-t border-slate-200 dark:border-white/10">
                {references.map((reference, index) => (
                  <a
                    key={reference.title}
                    href={reference.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid grid-cols-[30px_minmax(0,1fr)_18px] gap-3 border-b border-slate-200 py-5 transition dark:border-white/10 sm:grid-cols-[40px_minmax(0,1fr)_20px] sm:gap-4 sm:py-6"
                  >
                    <span className="pt-1 font-mono text-xs text-[#B42318] dark:text-red-400">
                      [{index + 1}]
                    </span>

                    <div>
                      <h3 className="text-sm leading-6 text-slate-900 transition group-hover:text-[#B42318] dark:text-slate-200 dark:group-hover:text-red-400 sm:text-base">
                        {reference.title}
                      </h3>

                      <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                        {reference.authors}
                      </p>

                      <p className="mt-2 break-all font-mono text-[10px] text-[#B42318]/80 dark:text-red-400/80">
                        {reference.href.replace("https://", "")}
                      </p>
                    </div>

                    <ExternalLink
                      size={15}
                      className="mt-1 text-slate-400 transition group-hover:text-[#B42318] dark:group-hover:text-red-400"
                    />
                  </a>
                ))}
              </div>

              <p className="mt-5 text-xs leading-6 text-slate-500 dark:text-slate-400">
                Bibliographic details and the relationship of each publication
                to the project should be verified against the original sources
                before formal academic submission.
              </p>
            </section>

            <footer className="border-t border-slate-300 pt-6 dark:border-white/15">
              <Link
                href="/blog?embed=1"
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 transition hover:text-[#B42318] dark:text-slate-400 dark:hover:text-red-400"
              >
                <ArrowLeft size={15} />
                Return to research and writing
              </Link>
            </footer>
          </article>

          {/* Desktop table of contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-8">
              <div className="pt-4">
                <Eyebrow>On this page</Eyebrow>

                <nav className="mt-5">
                  {sections.map((section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-start gap-3 border-b border-slate-200 py-3 text-xs leading-5 text-slate-500 transition hover:text-[#B42318] dark:border-white/10 dark:text-slate-400 dark:hover:text-red-400"
                    >
                      <span className="font-mono text-[10px] text-slate-400 group-hover:text-[#B42318] dark:group-hover:text-red-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{section.label}</span>
                    </a>
                  ))}
                </nav>

                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs text-slate-600 transition hover:text-[#B42318] dark:text-slate-300 dark:hover:text-red-400"
                >
                  <Github size={15} />
                  Source repository
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function Code2Icon() {
  return (
    <span className="inline-flex text-[#B42318] dark:text-red-400">
      <BrainCircuit size={18} />
    </span>
  );
}

