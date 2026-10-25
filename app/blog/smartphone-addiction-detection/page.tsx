
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  ChartNoAxesCombined,
  ChevronRight,
  Code2,
  Database,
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

const references = [
  {
    title: "Development and Validation of a Smartphone Addiction Scale",
    authors: "Kwon et al. (2013)",
    href: "https://doi.org/10.1371/journal.pone.0056936",
  },
  {
    title: "A Unified Approach to Interpreting Model Predictions",
    authors: "Lundberg and Lee (2017)",
    href: "https://arxiv.org/abs/1705.07874",
  },
  {
    title: "Random Forests",
    authors: "Breiman (2001)",
    href: "https://doi.org/10.1023/A:1010933404324",
  },
  {
    title: "Greedy Function Approximation: A Gradient Boosting Machine",
    authors: "Friedman (2001)",
    href: "https://doi.org/10.1214/aos/1013203451",
  },
  {
    title:
      "Increases in Depressive Symptoms and Links to Increased New Media Screen Time",
    authors: "Twenge et al. (2018)",
    href: "https://doi.org/10.1177/2167702617723376",
  },
];

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-7">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span className="font-mono text-sm text-blue-600 dark:text-blue-400">
          {number}
        </span>
        <span className="h-px w-8 bg-blue-500/60" />
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 sm:text-sm">
          {eyebrow}
        </span>
      </div>

      <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}

function ResearchCard({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: typeof Database;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-white/10 dark:bg-white/[0.035] sm:p-6">
      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
        <Icon size={20} />
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>

      <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
        {value}
      </p>

      <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
        {detail}
      </p>
    </div>
  );
}

export default function SmartphoneAddictionResearchPage() {
  return (
    <main className="min-h-screen bg-[#fafbfc] text-slate-800 dark:bg-[#080b10] dark:text-slate-200">
      <div className="mx-auto max-w-[1180px] px-4 pb-20 pt-6 sm:px-7 sm:pt-8 lg:px-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-lg py-2 text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          <ArrowLeft size={17} />
          Back to Blog
        </Link>

        {/* Research header */}
        <header className="relative mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#0d121b]">
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-500/[0.07] blur-3xl" />

          <div className="relative p-6 sm:p-9 lg:p-11">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
                <Microscope size={15} />
                AI / ML Research
              </span>

              <span className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-600 dark:border-white/10 dark:text-slate-400">
                Research paper
              </span>
            </div>

            <h1 className="mt-7 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
              Smartphone Addiction Detection Using Random Forest and SHAP
              Explainability
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-400">
              Exploring how behavioral smartphone usage patterns can be used
              for machine learning classification, with explainable AI to
              understand the factors behind model predictions.
            </p>

            <div className="mt-8 grid gap-6 border-t border-slate-200 pt-6 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Authors
                </p>
                <p className="mt-2 text-base font-medium text-slate-900 dark:text-white">
                  Bobby Balyan · Yogesh
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  B.Tech, Computer Science Engineering
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Institution
                </p>
                <p className="mt-2 text-base font-medium text-slate-900 dark:text-white">
                  CT Group of Institutions
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Jalandhar, Punjab, India
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Research guidance
                </p>
                <p className="mt-2 text-base font-medium text-slate-900 dark:text-white">
                  Dr. Ankita Gupta
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Project supervisor
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://github.com/aimlwithbobbybalyan/Digital-Addiction-Detection"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
              >
                <Github size={17} />
                View source code
                <ArrowUpRight size={16} />
              </a>

              <a
                href="#abstract"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-white/15 dark:bg-white/[0.025] dark:text-slate-300 dark:hover:text-blue-400"
              >
                <BookOpen size={17} />
                Read the research
              </a>
            </div>
          </div>
        </header>

        {/* Main layout */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_250px] lg:items-start">
          <article className="min-w-0 space-y-12 sm:space-y-16">
            {/* Abstract */}
            <section
              id="abstract"
              className="scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.025] sm:p-8"
            >
              <SectionHeading
                number="01"
                eyebrow="Abstract"
                title="Research overview"
              />

              <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
                Smartphones are deeply integrated into everyday life, but
                some usage patterns may indicate difficulty controlling phone
                use. This project investigates a machine learning approach to
                classifying behavioral patterns associated with problematic
                smartphone use using a dataset of 50,000 users.
              </p>

              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                The workflow constructs a target label using weighted
                behavioral rules, derives additional features, and compares
                Logistic Regression, Random Forest, and Gradient Boosting.
                SHAP is then used to examine the contribution of individual
                features to model predictions. In the reported analysis,
                Screen-to-Sleep Ratio had the highest mean absolute SHAP value.
              </p>

              <div className="mt-7 rounded-r-xl border-l-2 border-blue-500 bg-blue-50/60 py-4 pl-4 pr-3 dark:bg-blue-400/[0.05]">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Keywords
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
                  Digital wellness, smartphone usage, Random Forest,
                  Gradient Boosting, SHAP, feature engineering, explainable AI.
                </p>
              </div>
            </section>

            {/* At a glance */}
            <section>
              <SectionHeading
                number="02"
                eyebrow="At a glance"
                title="The experiment in numbers"
                description="A compact overview of the dataset and reported model results."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <ResearchCard
                  icon={Database}
                  label="Dataset size"
                  value="50,000"
                  detail="User records described in the paper"
                />
                <ResearchCard
                  icon={FlaskConical}
                  label="Input features"
                  value="16"
                  detail="Features described for model training after label construction"
                />
                <ResearchCard
                  icon={BrainCircuit}
                  label="Models evaluated"
                  value="3"
                  detail="Logistic Regression, Random Forest, Gradient Boosting"
                />
                <ResearchCard
                  icon={ChartNoAxesCombined}
                  label="Reported RF accuracy"
                  value="99.39%"
                  detail="Measured against rule-generated labels; not clinical diagnostic accuracy"
                />
              </div>
            </section>

            {/* Motivation */}
            <section id="motivation" className="scroll-mt-8">
              <SectionHeading
                number="03"
                eyebrow="Problem statement"
                title="Why study smartphone behavior?"
                description="Total screen time alone does not fully describe a person's relationship with their phone."
              />

              <div className="space-y-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                <p>
                  Heavy smartphone use and problematic use are not necessarily
                  the same. Behavioral patterns involving sleep, stress,
                  productivity, and social media use may provide additional
                  context for understanding a person's phone habits.
                </p>
                <p>
                  The project explores whether these signals can be combined
                  into a classification pipeline, and whether explainability
                  methods can help make the resulting predictions easier to
                  interpret.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Behavioral signals",
                    text: "Study phone use alongside sleep, stress, and productivity.",
                  },
                  {
                    title: "Feature engineering",
                    text: "Represent relationships between measurements, not just isolated values.",
                  },
                  {
                    title: "Interpretability",
                    text: "Explore which input features influence model predictions.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.025]"
                  >
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Methodology */}
            <section id="methodology" className="scroll-mt-8">
              <SectionHeading
                number="04"
                eyebrow="Methodology"
                title="From raw data to predictions"
                description="The pipeline described in the paper combines label engineering, feature construction, preprocessing, model training, and interpretation."
              />

              <div className="rounded-2xl border border-slate-200 bg-white px-5 shadow-sm dark:border-white/10 dark:bg-white/[0.025] sm:px-6">
                {[
                  {
                    step: "01",
                    title: "Dataset preparation",
                    text: "The paper describes 50,000 user records containing demographic, occupational, device, and behavioral variables. User_ID is excluded from model inputs.",
                  },
                  {
                    step: "02",
                    title: "Rule-based label construction",
                    text: "A weighted score is calculated from behavioral thresholds. Users with a total score of five or more are assigned Is_Addicted = 1.",
                  },
                  {
                    step: "03",
                    title: "Feature engineering",
                    text: "Four features are derived: Screen-to-Sleep Ratio, Social Media Ratio, Productivity-Stress Gap, and Total Screen Time.",
                  },
                  {
                    step: "04",
                    title: "Preprocessing and split",
                    text: "Categorical inputs are label-encoded, and the paper describes an 80/20 stratified train-test split with random_state 42.",
                  },
                  {
                    step: "05",
                    title: "Model training",
                    text: "Logistic Regression is used as a baseline, alongside Random Forest with 100 trees and Gradient Boosting with 100 estimators.",
                  },
                  {
                    step: "06",
                    title: "Explainability",
                    text: "TreeExplainer is used to compute SHAP values for a sample of 1,000 test records from the Random Forest model.",
                  },
                ].map((item, index) => (
                  <div
                    key={item.step}
                    className={`flex gap-4 py-6 ${
                      index !== 5
                        ? "border-b border-slate-200 dark:border-white/10"
                        : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 font-mono text-sm text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
                      {item.step}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-100/70 p-5 dark:border-white/10 dark:bg-white/[0.035] sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Derived feature
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                  Screen-to-Sleep Ratio
                </h3>
                <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white px-4 py-4 font-mono text-sm text-blue-700 dark:border-white/10 dark:bg-black/20 dark:text-blue-300">
                  Daily_Phone_Hours / Sleep_Hours
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400">
                  This feature represents the relationship between daily phone
                  use and sleep duration. It is a behavioral indicator used
                  by the project's model, not a validated clinical diagnostic
                  threshold.
                </p>
              </div>
            </section>

            {/* Results */}
            <section id="results" className="scroll-mt-8">
              <SectionHeading
                number="05"
                eyebrow="Experimental results"
                title="Comparing the classifiers"
                description="The following values are the overall accuracy figures reported in the paper."
              />

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.025]">
                <div className="grid grid-cols-[minmax(0,1fr)_100px] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/[0.035]">
                  <span>Model</span>
                  <span className="text-right">Accuracy</span>
                </div>

                {[
                  { name: "Logistic Regression", accuracy: "88.82%", width: "88.82%" },
                  { name: "Random Forest", accuracy: "99.39%", width: "99.39%" },
                  { name: "Gradient Boosting", accuracy: "99.48%", width: "99.48%" },
                ].map((model) => (
                  <div
                    key={model.name}
                    className="border-b border-slate-200 p-5 last:border-b-0 dark:border-white/10"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-base font-medium text-slate-800 dark:text-slate-200">
                        {model.name}
                      </span>
                      <span className="font-mono text-sm text-slate-700 dark:text-slate-300">
                        {model.accuracy}
                      </span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                      <div
                        className="h-full rounded-full bg-blue-600 dark:bg-blue-400"
                        style={{ width: model.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex gap-4 rounded-2xl border border-amber-300/70 bg-amber-50/70 p-5 dark:border-amber-300/20 dark:bg-amber-300/[0.05]">
                <ShieldAlert
                  className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-300"
                  size={21}
                />
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Important interpretation note
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    The target labels were generated from behavioral scoring
                    rules. Tree-based models can learn those same rules,
                    which can produce very high test accuracy. These results
                    do not independently establish clinical validity or prove
                    that the models can diagnose smartphone addiction.
                  </p>
                </div>
              </div>
            </section>

            {/* SHAP */}
            <section id="explainability" className="scroll-mt-8">
              <SectionHeading
                number="06"
                eyebrow="Explainable AI"
                title="What influenced the predictions?"
                description="The paper reports global feature importance using mean absolute SHAP values for 1,000 test records."
              />

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.025] sm:p-7">
                <div className="mb-7">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Reported SHAP feature importance
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Mean absolute SHAP value · Random Forest
                  </p>
                </div>

                <div className="space-y-6">
                  {featureImportance.map((feature) => (
                    <div key={feature.name}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-sm text-slate-600 dark:text-slate-300">
                          {feature.name}
                        </span>
                        <span className="shrink-0 font-mono text-sm text-slate-500 dark:text-slate-400">
                          {feature.value.toFixed(3)}
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                        <div
                          className="h-full rounded-full bg-blue-600 dark:bg-blue-400"
                          style={{
                            width: `${(feature.value / 0.147) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-7 border-t border-slate-200 pt-5 text-sm leading-7 text-slate-500 dark:border-white/10 dark:text-slate-400">
                  Bars are scaled to the largest reported value in this list.
                  They visualize the values transcribed in the paper and are
                  not a replacement for the original SHAP figures.
                </p>
              </div>

              <div className="mt-6 space-y-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                <p>
                  In the reported analysis, Screen-to-Sleep Ratio ranked
                  first, followed by Stress Level, Daily Phone Hours, and
                  Sleep Hours. This suggests that the relationship between
                  phone use and sleep was particularly influential in the
                  trained model.
                </p>
                <p>
                  SHAP describes how features contribute to the model's
                  predictions. It does not establish that a feature causes
                  problematic smartphone use, nor does feature importance
                  alone validate the target label.
                </p>
              </div>
            </section>

            {/* Limitations */}
            <section id="limitations" className="scroll-mt-8">
              <SectionHeading
                number="07"
                eyebrow="Critical evaluation"
                title="Limitations and responsible use"
                description="The reported results need to be understood in the context of the data and label-construction approach."
              />

              <div className="space-y-4">
                {[
                  {
                    title: "Rule-generated labels",
                    text: "The target is based on a weighted behavioral score rather than independently verified clinical diagnoses. The models may learn the scoring rules themselves.",
                  },
                  {
                    title: "Cross-sectional data",
                    text: "The dataset represents individual records rather than longitudinal histories, so changes in behavior over time are not captured.",
                  },
                  {
                    title: "Self-reported measurements",
                    text: "Stress and productivity scores may be affected by recall or reporting bias.",
                  },
                  {
                    title: "External validation",
                    text: "Performance should be evaluated against independently labeled data before making claims about real-world screening or clinical use.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.025] sm:p-6"
                  >
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Conclusion */}
            <section id="conclusion" className="scroll-mt-8">
              <SectionHeading
                number="08"
                eyebrow="Conclusion"
                title="Prediction is only part of the story"
              />

              <p className="text-base leading-7 text-slate-600 dark:text-slate-300">
                This project brings together behavioral feature engineering,
                supervised classification, and SHAP-based interpretation in
                one machine learning workflow. Its reported analysis highlights
                Screen-to-Sleep Ratio as the leading feature in the Random
                Forest model.
              </p>

              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
                The next important step is independent validation using
                appropriately labeled data. That would help determine whether
                the observed patterns generalize beyond the rules used to
                construct the target variable.
              </p>

              <div className="mt-7 rounded-2xl bg-[#0b1220] p-6 text-white shadow-sm sm:p-7">
                <div className="flex items-center gap-2 text-blue-300">
                  <Code2 size={19} />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Explore the implementation
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold">
                  Digital Addiction Detection
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-300">
                  Explore the project's source code and implementation details
                  in the GitHub repository.
                </p>
                <a
                  href="https://github.com/aimlwithbobbybalyan/Digital-Addiction-Detection"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-medium text-slate-900 transition hover:bg-blue-50"
                >
                  Open GitHub repository
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </section>

            {/* References */}
            <section id="references" className="scroll-mt-8">
              <SectionHeading
                number="09"
                eyebrow="Further reading"
                title="Selected references"
                description="A selection of references cited in the paper. Verify bibliographic details against the original publications before final submission."
              />

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white px-5 shadow-sm dark:border-white/10 dark:bg-white/[0.025] sm:px-6">
                {references.map((reference, index) => (
                  <a
                    key={reference.title}
                    href={reference.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex gap-4 border-b border-slate-200 py-5 last:border-b-0 dark:border-white/10"
                  >
                    <span className="pt-1 font-mono text-sm text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-medium leading-6 text-slate-800 transition group-hover:text-blue-600 dark:text-slate-200 dark:group-hover:text-blue-400">
                        {reference.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                        {reference.authors}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="mt-1 shrink-0 text-slate-400 transition group-hover:text-blue-500"
                    />
                  </a>
                ))}
              </div>
            </section>

            <footer className="border-t border-slate-200 pt-6 dark:border-white/10">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg py-2 text-sm font-medium text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
              >
                <ArrowLeft size={16} />
                Return to all articles
              </Link>
            </footer>
          </article>

          {/* Desktop table of contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.025]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                In this research
              </p>

              <nav className="mt-4 space-y-1">
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="group flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 dark:text-slate-400 dark:hover:bg-blue-400/10 dark:hover:text-blue-300"
                  >
                    {section.label}
                    <ChevronRight
                      size={15}
                      className="shrink-0 opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                ))}
              </nav>

              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-white/10">
                <a
                  href="https://github.com/aimlwithbobbybalyan/Digital-Addiction-Detection"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg py-2 text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                >
                  <Github size={16} />
                  Source repository
                  <ArrowUpRight size={14} className="ml-auto" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
