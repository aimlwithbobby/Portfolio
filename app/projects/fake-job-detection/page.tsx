import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  FileText,
} from "lucide-react";

const screenshots = [
  {
    src: "/fakejob/Industry-edadashboard.png",
    alt: "Fake job detection dashboard home page",
    caption: "Overview dashboard Industrudy Fraud",
  },
  {
    src: "/fakejob/Fake-job.png",
    alt: "Hiring market exploratory data analysis dashboard",
    caption: "Hiring market analysis",
  },
  {
    src: "/fakejob/JobChecker.png",
    alt: "Job posting fraud risk checker",
    caption: "Job posting risk checker",
  },
  {
    src: "/fakejob/Model-Insights.png",
    alt: "Machine learning model insights and feature analysis",
    caption: "Model insights",
  },
  {
    src: "/fakejob/Limitations-Bias.png",
    alt: "Model limitations and bias transparency page",
    caption: "Limitations and bias",
  },
];

const technologies = [
  "Python",
  "Streamlit",
  "Scikit-learn",
  "TF-IDF",
  "SMOTE",
  "SHAP",
  "MySQL",
  "SQLAlchemy",
  "Pandas",
  "Plotly",
  "Matplotlib",
  "Seaborn",
];

const capabilities = [
  {
    number: "01",
    title: "Job posting risk checker",
    description:
      "Enter a job title, company, description, and requirements, then indicate whether salary and a company logo are provided. The app returns a fraud probability, a risk label, a set of visible red flags, and text features that help explain the result.",
  },
  {
    number: "02",
    title: "Explainable warning signals",
    description:
      "The checker evaluates signals such as missing salary details, an absent company profile, missing requirements, urgency language, a very short description, and a missing logo. These signals give users context alongside the model score.",
  },
  {
    number: "03",
    title: "Hiring market exploration",
    description:
      "Interactive dashboard tabs examine the dataset overall, compare geographic patterns, explore differences in posting text, and compare fraud rates across industries and employment types.",
  },
  {
    number: "04",
    title: "Model insights and transparency",
    description:
      "The model insights area presents evaluation metrics and feature importance. SHAP explanations and influential TF-IDF terms help show which inputs contributed to a prediction, while a dedicated page documents known limitations and potential bias.",
  },
  {
    number: "05",
    title: "SQL-powered analytics",
    description:
      "Six MySQL views provide dashboard summaries for fraud rates, industry risk, high-risk jobs, country trends, employment types, and salary disclosure. The app can fall back to the cleaned CSV dataset when MySQL is unavailable.",
  },
  {
    number: "06",
    title: "Class-imbalance handling",
    description:
      "Fraudulent examples are a small minority in the source dataset. The training workflow uses SMOTE to address class imbalance and a configurable probability threshold to balance catching more suspicious postings against false alarms.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Prepare the data",
    text: "Clean job text, combine relevant fields, and derive features such as salary availability, description length, and urgency language.",
  },
  {
    number: "02",
    title: "Train the classifier",
    text: "Convert text to TF-IDF features, address class imbalance with SMOTE, train and evaluate the classifier, then save the model artifacts.",
  },
  {
    number: "03",
    title: "Load analytics data",
    text: "Load the cleaned postings into MySQL and use analytical views for dashboard KPIs and hiring-market comparisons.",
  },
  {
    number: "04",
    title: "Check a posting",
    text: "The Streamlit app applies the saved text and numerical feature pipeline, estimates a fraud probability, and displays the score with supporting indicators.",
  },
];

const sqlViews = [
  ["fraud_summary", "Total postings, fraud count, and overall fraud rate"],
  ["industry_risk", "Fraud rates by industry"],
  ["high_risk_jobs", "Postings with multiple risk indicators"],
  ["country_fraud_analysis", "Fraud rates by country"],
  ["employment_type_fraud", "Fraud rates by employment type"],
  ["salary_fraud_analysis", "Comparison by salary disclosure"],
];

export default function FakeJobDetectionProjectPage() {
  return (
    <main className="min-h-screen bg-[#faf8f3] px-3 py-6 text-black dark:bg-[#171313] dark:text-white sm:px-6 sm:py-10">
      <article className="mx-auto max-w-6xl overflow-hidden border border-[#e7e0d5] bg-[#faf8f3] dark:border-white/10 dark:bg-neutral-950">
        <div className="h-1 w-full bg-[#C2410C]" />

        <div className="p-4 sm:p-7 lg:p-10">
          <Link
            href="/projects?embed=1"
            className="inline-flex items-center gap-2 font-['Archivo',sans-serif] text-sm text-black transition-colors hover:text-[#C2410C] dark:text-white"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden sm:mt-8">
            <Image
              src="/fakejob/EDA-Dashboards.png"
              alt="Fake Job Detection and Hiring Market Analysis dashboard preview"
              fill
              priority
              sizes="(min-width: 1152px) 1080px, 100vw"
              className="object-contain"
            />
          </div>

          <header className="mx-auto max-w-4xl py-8 sm:py-10">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              <FileText size={14} />
              Project case file · Machine learning and analytics
            </p>

            <h1 className="mt-4 font-['Archivo',sans-serif] text-3xl font-semibold leading-tight tracking-tight text-black dark:text-white sm:text-4xl lg:text-5xl">
              Fake Job Detection &amp; Hiring Market Analysis
            </h1>

            <p className="mt-5 max-w-3xl font-['Archivo',sans-serif] text-base leading-7 text-black dark:text-white sm:text-lg sm:leading-8">
              An end-to-end machine learning and SQL analytics application for
              checking suspicious job postings and exploring patterns in the
              hiring market. It combines text classification, explainable risk
              signals, a Streamlit dashboard, and MySQL analytical views in one
              workflow.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="border border-[#d8d4cc] bg-[#EBE9E4] px-3 py-1.5 font-['Archivo',sans-serif] text-xs text-black dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://Hiring-Market-And-Fake-Job-Detection-Analysis-2026.streamlit.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#045B96] px-5 py-3 font-['Archivo',sans-serif] text-sm font-medium text-white transition-colors hover:bg-[#034775]"
              >
                Open live dashboard
                <ExternalLink size={15} />
              </a>
              <a
                href="https://github.com/aimlwithbobby/Hiring-Market-And-Fake-Job-Detection-Analysis"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-black px-5 py-3 font-['Archivo',sans-serif] text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                View source on GitHub
                <ExternalLink size={15} />
              </a>
            </div>
          </header>

          <section className="border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              Project overview
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              From raw postings to explainable risk checks
            </h2>
            <div className="mt-5 grid gap-6 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white md:grid-cols-[1.2fr_0.8fr] sm:text-base">
              <div className="space-y-4">
                <p>
                  The project uses the Real / Fake Job Postings dataset, which
                  contains approximately 17,880 records. A Jupyter notebook
                  cleans and prepares the data, builds text and numerical
                  features, trains the classifier, and saves the artifacts used
                  by the app.
                </p>
                <p>
                  The dashboard brings together two related tasks: estimating
                  whether an individual posting resembles fraudulent examples
                  in the training data, and exploring how risk varies across
                  the dataset by geography, industry, employment type, and
                  salary disclosure.
                </p>
              </div>
              <aside className="border border-[#e7e0d5] bg-[#fffaf1] p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5">
                <h3 className="font-['Archivo',sans-serif] text-base font-semibold text-black dark:text-white">
                  At a glance
                </h3>
                <dl className="mt-4 space-y-3 font-['Archivo',sans-serif] text-sm">
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Dataset</dt>
                    <dd className="text-right font-medium text-black dark:text-white">
                      ~17,880 postings
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Text method</dt>
                    <dd className="text-right font-medium text-black dark:text-white">
                      TF-IDF, 1–2 grams
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Dashboard</dt>
                    <dd className="text-right font-medium text-black dark:text-white">
                      Streamlit
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Analytics</dt>
                    <dd className="text-right font-medium text-black dark:text-white">
                      MySQL views + CSV fallback
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              Application features
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              A checker and an analytics workspace
            </h2>
            <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {capabilities.map((item) => (
                <article
                  key={item.number}
                  className="border-t border-[#e7e0d5] pt-4 dark:border-white/10"
                >
                  <span className="font-mono text-xs text-[#C2410C] dark:text-orange-300">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-['Archivo',sans-serif] text-lg font-semibold text-black dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              Machine learning workflow
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              How a job check is produced
            </h2>
            <ol className="mt-5 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
              {workflow.map((step) => (
                <li
                  key={step.number}
                  className="border-t border-[#e7e0d5] py-4 pr-5 dark:border-white/10 sm:py-5"
                >
                  <span className="font-mono text-xs text-[#C2410C] dark:text-orange-300">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-['Archivo',sans-serif] text-base font-semibold text-black dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-['Archivo',sans-serif] text-sm leading-6 text-black dark:text-white">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              SQL analytics
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              Six views behind the dashboard
            </h2>
            <div className="mt-5 grid gap-0 sm:grid-cols-2">
              {sqlViews.map(([name, description], index) => (
                <div
                  key={name}
                  className="flex gap-4 border-t border-[#e7e0d5] py-4 dark:border-white/10"
                >
                  <span className="font-mono text-xs text-[#C2410C] dark:text-orange-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-mono text-sm font-semibold text-black dark:text-white">
                      {name}
                    </h3>
                    <p className="mt-1 font-['Archivo',sans-serif] text-sm leading-6 text-black dark:text-white">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 grid gap-7 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:grid-cols-2 sm:pt-9">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
                Explainability
              </p>
              <h2 className="mt-2 font-['Archivo',sans-serif] text-xl font-semibold text-black dark:text-white">
                Scores with supporting context
              </h2>
              <p className="mt-3 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                The application pairs a probability score with visible red-flag
                checks and model-derived text signals. SHAP and feature
                importance views help inspect how features influence model
                outputs. These explanations describe the model&apos;s behavior;
                they do not independently verify whether a company or job is
                genuine.
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
                Limitations and bias
              </p>
              <h2 className="mt-2 font-['Archivo',sans-serif] text-xl font-semibold text-black dark:text-white">
                Treat the result as a risk signal
              </h2>
              <p className="mt-3 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                The dataset is historical, English-focused, and heavily
                associated with the United States. Hiring practices and scam
                tactics change over time, and the model may perform differently
                on modern postings or other regions and languages. A high score
                is not proof of fraud, and a low score does not guarantee a job
                is safe. Verify employers and offers independently.
              </p>
            </div>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
                  Screenshots
                </p>
                <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
                  Inside the application
                </h2>
              </div>
              <span className="font-mono text-xs text-black dark:text-white">
                {String(screenshots.length).padStart(2, "0")} images
              </span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {screenshots.map((screenshot, index) => (
                <figure key={screenshot.src} className="min-w-0">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center gap-2 border-t border-[#e7e0d5] pt-2 font-['Archivo',sans-serif] text-xs text-black dark:border-white/10 dark:text-white">
                    <span className="font-mono text-[#C2410C] dark:text-orange-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {screenshot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <div className="mt-9 border-t border-[#e7e0d5] pt-5 dark:border-white/10">
            <Link
              href="/projects?embed=1"
              className="inline-flex items-center gap-2 font-['Archivo',sans-serif] text-sm font-medium text-black transition-colors hover:text-[#C2410C] dark:text-white"
            >
              <ArrowLeft size={15} />
              Back to project grid
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

