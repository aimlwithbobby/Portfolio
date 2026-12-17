import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, FileText } from "lucide-react";

const screenshots = [
  {
    src: "/ev/Dashboard-Home-Overview.png",
    alt: "EV charging demand analysis dashboard overview",
    caption: "Dashboard overview",
  },
  {
    src: "/ev/Priority-Cities1.png",
    alt: "Priority cities ranked for charging infrastructure investment",
    caption: "Priority cities",
  },
  {
    src: "/ev/Trends-Analysis.png",
    alt: "Latest geographic analysis of EV adoption and charging stations",
    caption: "Latest geographic analysis",
  },
  {
    src: "/ev/SQL-Insights.png",
    alt: "SQL-powered charging infrastructure insights",
    caption: "SQL insights",
  },
  {
    src: "/ev/Feature-Intelligence.png",
    alt: "EV charging demand forecast view",
    caption: "Forecast view",
  },
];

const technologies = [
  "Python",
  "Streamlit",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "MySQL",
  "SQLAlchemy",
  "PyMySQL",
  "Plotly",
  "Matplotlib",
  "Seaborn",
  "Power BI",
];

const dashboardAreas = [
  {
    number: "01",
    title: "Market overview",
    description:
      "Executive KPIs summarize EV adoption and infrastructure health across the dataset, giving planners a quick view of market conditions and charging coverage.",
  },
  {
    number: "02",
    title: "Priority cities",
    description:
      "City-level rankings combine priority scores and coverage gaps to highlight markets that may need investment attention. Results can be filtered and exported for further review.",
  },
  {
    number: "03",
    title: "Growth and trends",
    description:
      "Monthly and yearly comparisons track EV registrations and charging station growth, including month-over-month and year-over-year changes.",
  },
  {
    number: "04",
    title: "Geographic demand",
    description:
      "A location plot and country, year, and infrastructure-status filters help compare EV registrations, charging availability, and status groups across the included markets.",
  },
  {
    number: "05",
    title: "Data and exports",
    description:
      "Review the filtered city-month data and download the selected records or priority-city table for follow-up analysis.",
  },
  {
    number: "06",
    title: "SQL insights and forecasts",
    description:
      "The notebook and MySQL analyses explore investment priorities, monthly and yearly growth, infrastructure status, charging deserts, and city-tier gaps. Model and forecast exports are exploratory.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Collect and prepare",
    text: "Start with the repository-supplied city-month CSV: 14,120 rows and 27 fields. Its upstream provider and collection method are not documented.",
  },
  {
    number: "02",
    title: "Store and model the data",
    text: "The notebook prepares 13,375 rows and 58 fields for January 2021 through December 2025, covering 24 countries and 227 city names.",
  },
  {
    number: "03",
    title: "Create analytical views",
    text: "MySQL schema and queries examine priority cities, monthly and yearly growth, infrastructure status, charging deserts, and city-tier gaps; saved results are included as CSVs.",
  },
  {
    number: "04",
    title: "Explore and export",
    text: "Use Streamlit filters, charts, a location plot, and CSV downloads to explore the included dataset. The dashboard is not connected to a live data feed.",
  },
];

const sqlViews = [
  ["Investment review", "Compare city priority scores and coverage gaps."],
  ["Monthly adoption", "Review monthly totals and previous-month change."],
  ["Infrastructure status", "Compare status groups and their average measures."],
  ["Charging deserts", "Rank locations marked Critical Gap or Needs Attention."],
  ["City-tier gaps", "Compare registrations, stations, coverage gaps, and priority by tier."],
  ["Year-over-year growth", "Review annual EV totals and year-over-year change."],
];

export default function EvChargingDemandProjectPage() {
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
              src="/ev/Dashboard.png"
              alt="Latest geographic analysis preview from the EV project"
              fill
              priority
              sizes="(min-width: 1152px) 1080px, 100vw"
              className="object-contain"
            />
          </div>

          <header className="mx-auto max-w-4xl py-8 sm:py-10">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              <FileText size={14} />
              Project case file · EV infrastructure analytics
            </p>

            <h1 className="mt-4 font-['Archivo',sans-serif] text-3xl font-semibold leading-tight tracking-tight text-black dark:text-white sm:text-4xl lg:text-5xl">
              EV Charging Infrastructure Demand Analysis
            </h1>

            <p className="mt-5 max-w-3xl font-['Archivo',sans-serif] text-base leading-7 text-black dark:text-white sm:text-lg sm:leading-8">
              An exploratory analysis of city-level EV adoption and charging
              availability across 24 countries. The project combines data
              preparation, MySQL business analyses, model artifacts, and a
              Streamlit dashboard built around 13,375 prepared records.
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
                href="https://github.com/aimlwithbobby/EV-Charging-Infrastructure-Demand-Analysis"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-black px-5 py-3 font-['Archivo',sans-serif] text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                View source on GitHub
                <ExternalLink size={15} />
              </a>
              <span className="inline-flex items-center border border-[#d8d1c5] px-4 py-3 font-['Archivo',sans-serif] text-sm text-black dark:border-white/20 dark:text-white">
                Live dashboard pending
              </span>
            </div>
          </header>

          <section className="border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              Project overview
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              Connecting EV growth with charging availability
            </h2>
            <div className="mt-5 grid gap-6 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white md:grid-cols-[1.2fr_0.8fr] sm:text-base">
              <div className="space-y-4">
                <p>
                  This analysis combines city-level EV registrations, charging
                  station availability, population, geography, growth measures,
                  and infrastructure status. The prepared dataset spans January
                  2021 through December 2025 and contains 13,375 rows and 58
                  fields.
                </p>
                <p>
                  The dataset is supplied with the project repository, but its
                  upstream provider and license are not documented. Treat
                  findings as exploratory, not verified real-world estimates.
                  The priority-score formula and coverage-gap threshold are
                  also undocumented, so rankings are comparisons within this
                  dataset rather than funding recommendations.
                </p>
              </div>
              <aside className="border border-[#e7e0d5] bg-[#fffaf1] p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5">
                <h3 className="font-['Archivo',sans-serif] text-base font-semibold text-black dark:text-white">
                  At a glance
                </h3>
                <dl className="mt-4 space-y-3 font-['Archivo',sans-serif] text-sm">
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Coverage</dt>
                    <dd className="text-right font-medium text-black dark:text-white">24 countries · 227 cities</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Dataset</dt>
                    <dd className="text-right font-medium text-black dark:text-white">13,375 prepared rows</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Dashboard</dt>
                    <dd className="text-right font-medium text-black dark:text-white">Streamlit + Plotly</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Data layer</dt>
                    <dd className="text-right font-medium text-black dark:text-white">MySQL + SQL views</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              Dashboard sections
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              Explore demand from several angles
            </h2>
            <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {dashboardAreas.map((area) => (
                <article key={area.number} className="border-t border-[#e7e0d5] pt-4 dark:border-white/10">
                  <span className="font-mono text-xs text-[#C2410C] dark:text-orange-300">{area.number}</span>
                  <h3 className="mt-3 font-['Archivo',sans-serif] text-lg font-semibold text-black dark:text-white">{area.title}</h3>
                  <p className="mt-2 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">{area.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              Analysis workflow
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              From source data to planning insights
            </h2>
            <ol className="mt-5 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
              {workflow.map((step) => (
                <li key={step.number} className="border-t border-[#e7e0d5] py-4 pr-5 dark:border-white/10 sm:py-5">
                  <span className="font-mono text-xs text-[#C2410C] dark:text-orange-300">{step.number}</span>
                  <h3 className="mt-2 font-['Archivo',sans-serif] text-base font-semibold text-black dark:text-white">{step.title}</h3>
                  <p className="mt-2 font-['Archivo',sans-serif] text-sm leading-6 text-black dark:text-white">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              SQL analytics
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              Six reusable views
            </h2>
            <div className="mt-5 grid gap-0 sm:grid-cols-2">
              {sqlViews.map(([name, description], index) => (
                <div key={name} className="flex gap-4 border-t border-[#e7e0d5] py-4 dark:border-white/10">
                  <span className="font-mono text-xs text-[#C2410C] dark:text-orange-300">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-mono text-sm font-semibold text-black dark:text-white">{name}</h3>
                    <p className="mt-1 font-['Archivo',sans-serif] text-sm leading-6 text-black dark:text-white">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 grid gap-7 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:grid-cols-2 sm:pt-9">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">Forecasting</p>
              <h2 className="mt-2 font-['Archivo',sans-serif] text-xl font-semibold text-black dark:text-white">Exploratory model outputs</h2>
              <p className="mt-3 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                The notebook includes regression, classification, priority
                score prediction, and time-series forecasting. Current metrics
                are exploratory: row-based splits and full-history city-average
                features can expose future information, so the reported scores
                are not validated estimates of future performance.
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">Business intelligence</p>
              <h2 className="mt-2 font-['Archivo',sans-serif] text-xl font-semibold text-black dark:text-white">Power BI project files</h2>
              <p className="mt-3 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                The repository includes a Power BI Dashboards folder and
                related assets alongside the interactive Streamlit dashboard.
              </p>
            </div>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">Screenshots</p>
                <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">Inside the dashboard</h2>
              </div>
              <span className="font-mono text-xs text-black dark:text-white">{String(screenshots.length).padStart(2, "0")} images</span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {screenshots.map((screenshot, index) => (
                <figure key={screenshot.src} className="min-w-0">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={screenshot.src} alt={screenshot.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-contain" />
                  </div>
                  <figcaption className="mt-2 flex items-center gap-2 border-t border-[#e7e0d5] pt-2 font-['Archivo',sans-serif] text-xs text-black dark:border-white/10 dark:text-white">
                    <span className="font-mono text-[#C2410C] dark:text-orange-300">{String(index + 1).padStart(2, "0")}</span>
                    {screenshot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <div className="mt-9 border-t border-[#e7e0d5] pt-5 dark:border-white/10">
            <Link href="/projects?embed=1" className="inline-flex items-center gap-2 font-['Archivo',sans-serif] text-sm font-medium text-black transition-colors hover:text-[#C2410C] dark:text-white">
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

