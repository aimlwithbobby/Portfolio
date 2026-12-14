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
    src: "/ev/Priority-Cities.png",
    alt: "Priority cities ranked for charging infrastructure investment",
    caption: "Priority cities",
  },
  {
    src: "/ev/Trends-Analysis.png",
    alt: "Electric vehicle registration and charging station trends",
    caption: "Growth trends",
  },
  {
    src: "/ev/Geographic-Analysis.png",
    alt: "Geographic analysis of EV adoption and charging stations",
    caption: "Geographic analysis",
  },
  {
    src: "/ev/SQL-Insights.png",
    alt: "SQL-powered charging infrastructure insights",
    caption: "SQL insights",
  },
  {
    src: "/ev/Forecast-View.png",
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
  "Power BI (planned)",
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
      "Interactive maps and country or city filters help explore EV registrations, charging availability, city tiers, and underserved areas across European markets.",
  },
  {
    number: "05",
    title: "Feature intelligence",
    description:
      "Exploratory analysis examines variables associated with EV registrations and helps identify patterns that may inform infrastructure planning.",
  },
  {
    number: "06",
    title: "SQL insights and forecasts",
    description:
      "Reusable SQL views provide business-ready results. The dashboard also includes an optional forecast view and downloadable filtered data for continued analysis.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Collect and prepare",
    text: "Load city-level EV and infrastructure records from CSV, then standardize country names, city tiers, dates, and infrastructure status values.",
  },
  {
    number: "02",
    title: "Store and model the data",
    text: "Load cleaned records into the MySQL ev_data table, including EV registrations, charging availability, population, growth, coverage gaps, and priority measures.",
  },
  {
    number: "03",
    title: "Create analytical views",
    text: "SQL views summarize priority cities, growth, infrastructure status, charging deserts, city-tier gaps, and year-over-year comparisons.",
  },
  {
    number: "04",
    title: "Explore and export",
    text: "Use Streamlit filters, charts, maps, optional forecasts, and CSV downloads to investigate markets and share the resulting analysis.",
  },
];

const sqlViews = [
  ["v_top_priority_cities", "Ranks cities with the highest infrastructure investment priority."],
  ["v_monthly_mom_growth", "Summarizes month-over-month EV growth."],
  ["v_infra_status_profile", "Profiles markets by infrastructure status."],
  ["v_charging_deserts", "Highlights underserved markets with charging gaps."],
  ["v_city_tier_gap", "Compares coverage gaps across city tiers."],
  ["v_yoy_ev_growth", "Compares year-over-year EV and charging station growth."],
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
              src="/ev/Priority-Cities.png"
              alt="EV Charging Infrastructure Demand Analysis dashboard preview"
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
              A city-level decision-support project for finding gaps in electric
              vehicle charging coverage, ranking cities for investment
              attention, and exploring adoption and infrastructure trends across
              European markets. It combines data preparation, MySQL analytics,
              and an interactive Streamlit dashboard over more than 14,000
              records.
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
                  EV adoption is increasing, but charging infrastructure is not
                  evenly distributed. This project combines city-level EV
                  registrations, charging station availability, population,
                  geography, growth measures, and infrastructure status to help
                  reveal where demand and coverage may be out of balance.
                </p>
                <p>
                  The analysis is designed as a planning aid for transport
                  teams and investors. It surfaces priority markets and
                  charging deserts, supports comparisons across countries and
                  city tiers, and exports filtered data for follow-up work.
                  Rankings help direct investigation; they are not a substitute
                  for local feasibility studies or investment decisions.
                </p>
              </div>
              <aside className="border border-[#e7e0d5] bg-[#fffaf1] p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5">
                <h3 className="font-['Archivo',sans-serif] text-base font-semibold text-black dark:text-white">
                  At a glance
                </h3>
                <dl className="mt-4 space-y-3 font-['Archivo',sans-serif] text-sm">
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Coverage</dt>
                    <dd className="text-right font-medium text-black dark:text-white">European cities</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#e7e0d5] pt-3 dark:border-white/10">
                    <dt className="text-black dark:text-white">Dataset</dt>
                    <dd className="text-right font-medium text-black dark:text-white">14,000+ records</dd>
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
              <h2 className="mt-2 font-['Archivo',sans-serif] text-xl font-semibold text-black dark:text-white">A forecast-ready analysis workflow</h2>
              <p className="mt-3 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                The project includes an optional forecast view and exports
                analysis-ready data for further modeling. Advanced model
                comparisons and forecasting improvements are listed as future
                work, so forecast outputs should be interpreted in line with the
                implemented methods and available data.
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">Business intelligence</p>
              <h2 className="mt-2 font-['Archivo',sans-serif] text-xl font-semibold text-black dark:text-white">Power BI companion planned</h2>
              <p className="mt-3 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                A four-page Power BI dashboard is listed as pending in the
                project documentation. The current interactive dashboard is
                built with Streamlit; Power BI is not presented here as a
                completed deliverable.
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

