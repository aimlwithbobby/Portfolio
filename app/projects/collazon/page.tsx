import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, FileText } from "lucide-react";

const galleryImages = [
  {
    src: "/collazon-home.png",
    alt: "Collazon student marketplace home page",
  },
  // Add each additional image here using its file in public/, for example
  { src: "/admin-panel.png", alt: "Collazon listing details" },
  { src: "/collazon-browse.png", alt: "Collazon student messaging" },
];

const technologies = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS",
  "Supabase Auth",
  "PostgreSQL",
  "Row Level Security",
  "Supabase Storage",
  "Supabase Realtime",
  "FastAPI assistant (optional)",
];

const platformFeatures = [
  {
    number: "01",
    title: "Student-first marketplace",
    description:
      "Collazon gives CT Group students at Shahpur Campus one place to find textbooks, calculators, electronics, engineering gear, and hostel essentials. Students can browse approved listings, search, filter by category or listing type, and open a page with the item details.",
  },
  {
    number: "02",
    title: "Buy, sell, rent, exchange, or give away",
    description:
      "Students can create listings for different kinds of campus exchanges. Listing forms include item information, validated images, and seller contact details. New listings remain pending until an administrator approves them.",
  },
  {
    number: "03",
    title: "Verified accounts and access controls",
    description:
      "Students sign in with Supabase email/password or Google OAuth. College-domain eligibility is checked, while server-side authorization verifies account eligibility, ownership, and administrator access for protected actions.",
  },
  {
    number: "04",
    title: "Messaging, favourites, and reporting",
    description:
      "Signed-in students can save listings, manage favourites, and message listing owners. Conversations are limited to their participants, include unread counts and message controls, and support reporting. Supabase Realtime updates messaging and notifications.",
  },
  {
    number: "05",
    title: "Rental requests and direct handovers",
    description:
      "Students can request rental date ranges. The server calculates quotes and the system prevents conflicting reservations. Students coordinate the physical pickup, handover, and return directly with one another.",
  },
  {
    number: "06",
    title: "Administrator moderation",
    description:
      "Protected admin pages support management of users, listings, reports, and disputes. Moderation keeps unapproved listings out of public marketplace discovery until an administrator reviews them.",
  },
];

const userJourney = [
  {
    number: "01",
    label: "Authenticate",
    text: "A student signs in and their account eligibility is checked.",
  },
  {
    number: "02",
    label: "Create or discover",
    text: "They submit a listing for review or browse approved campus listings.",
  },
  {
    number: "03",
    label: "Connect",
    text: "Interested students message the listing owner through a participant-only conversation.",
  },
  {
    number: "04",
    label: "Arrange the exchange",
    text: "Students coordinate a direct campus handover; rental dates are checked by the server.",
  },
];

export default function CollazonProjectPage() {
  return (
    <main className="min-h-screen bg-[#faf8f3] px-3 py-6 text-black dark:bg-[#171313] dark:text-white sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl overflow-hidden border border-[#e7e0d5] bg-[#faf8f3] dark:border-white/10 dark:bg-neutral-950">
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
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              fill
              priority
              sizes="(min-width: 1152px) 1080px, 100vw"
              className="object-contain"
            />
          </div>

          <header className="mx-auto max-w-4xl py-8 sm:py-10">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              <FileText size={14} />
              Project case file · Campus marketplace
            </p>

            <h1 className="mt-4 font-['Archivo',sans-serif] text-3xl font-semibold leading-tight tracking-tight text-black dark:text-white sm:text-4xl lg:text-5xl">
              Collazon — Student Campus Marketplace
            </h1>

            <p className="mt-5 max-w-3xl font-['Archivo',sans-serif] text-base leading-7 text-black dark:text-white sm:text-lg sm:leading-8">
              Collazon connects students at CT Group&apos;s Shahpur Campus to buy,
              sell, rent, exchange, and give away everyday campus items. It
              brings listings, student messaging, moderation, and rental
              requests together in one campus-focused marketplace.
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

            <a
              href="https://collazon.tech/"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex w-fit items-center gap-2 bg-[#045B96] px-5 py-3 font-['Archivo',sans-serif] text-sm font-medium text-white transition-colors hover:bg-[#034775]"
            >
              Visit Collazon
              <ExternalLink size={15} />
            </a>
          </header>

          <section className="border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              What the platform supports
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              One marketplace for campus exchanges
            </h2>

            <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {platformFeatures.map((feature) => (
                <article
                  key={feature.number}
                  className="border-t border-[#e7e0d5] pt-4 dark:border-white/10"
                >
                  <span className="font-mono text-xs text-[#C2410C] dark:text-orange-300">
                    {feature.number}
                  </span>
                  <h3 className="mt-3 font-['Archivo',sans-serif] text-lg font-semibold text-black dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
              Student flow
            </p>
            <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
              From listing to campus handover
            </h2>

            <ol className="mt-5 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
              {userJourney.map((step) => (
                <li
                  key={step.number}
                  className="border-t border-[#e7e0d5] py-4 pr-5 dark:border-white/10 sm:py-5"
                >
                  <span className="font-mono text-xs text-[#C2410C] dark:text-orange-300">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-['Archivo',sans-serif] text-base font-semibold text-black dark:text-white">
                    {step.label}
                  </h3>
                  <p className="mt-2 font-['Archivo',sans-serif] text-sm leading-6 text-black dark:text-white">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-10 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:pt-9">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
                  Screenshots
                </p>
                <h2 className="mt-2 font-['Archivo',sans-serif] text-2xl font-semibold text-black dark:text-white sm:text-3xl">
                  Inside Collazon
                </h2>
              </div>
              <span className="font-mono text-xs text-black dark:text-white">
                {String(galleryImages.length).padStart(2, "0")} images
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {galleryImages.map((image, index) => (
                <figure key={image.src} className="min-w-0">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="mt-2 flex items-center gap-2 border-t border-[#e7e0d5] pt-2 font-['Archivo',sans-serif] text-xs text-black dark:border-white/10 dark:text-white">
                    <span className="font-mono text-[#C2410C] dark:text-orange-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {image.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="mt-10 grid gap-6 border-t border-[#e7e0d5] pt-7 dark:border-white/10 sm:mt-12 sm:grid-cols-2 sm:pt-9">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
                Architecture
              </p>
              <h2 className="mt-2 font-['Archivo',sans-serif] text-xl font-semibold text-black dark:text-white">
                Web app with Supabase services
              </h2>
              <p className="mt-3 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                The web application uses Next.js and React. Supabase provides
                authentication, PostgreSQL data storage with Row Level Security,
                image storage, and realtime updates. An optional FastAPI service
                can answer grounded, read-only marketplace and policy questions.
              </p>
            </div>

            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] dark:text-orange-300">
                Safety boundaries
              </p>
              <h2 className="mt-2 font-['Archivo',sans-serif] text-xl font-semibold text-black dark:text-white">
                No payment processing in this release
              </h2>
              <p className="mt-3 font-['Archivo',sans-serif] text-sm leading-7 text-black dark:text-white">
                Collazon does not collect card details, process real payments, or
                hold deposits. Students coordinate exchanges and physical campus
                handovers directly. Payment and ML capabilities described in the
                roadmap are not active in the current release.
              </p>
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
      </div>
    </main>
  );
}
