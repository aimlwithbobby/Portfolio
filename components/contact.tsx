"use client";

const email = "bobbybalyanaiml@gmail.com";
const resume =
  "https://drive.google.com/file/d/1iuchjVYGo4SUW6IYGZjfwdq1OkZIIA6k/view?usp=sharing";
const github = "https://github.com/aimlwithbobbybalyan";
const linkedin = "https://www.linkedin.com/in/bobby-balyan-9b1b1127a";
const x = "https://x.com/_bobbybalyan";

const pillBase =
  "inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-2 text-sm font-medium text-slate-800 transition hover:border-[#4188F6]/50 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10";

const iconPill = "h-4 w-4 shrink-0";

export function Contact() {
  return (
    <section id="contact" className="w-full py-8">
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
        {/* Empty left column keeps the contact box aligned with the right blog card */}
        <div className="hidden md:block" />

        {/* Contact banner */}
        <div className="ml-auto w-full max-w-[570px] rounded-[20px] border border-[#00e1ff]/40 bg-[#DAF1FB] p-5 shadow-sm sm:p-6 dark:bg-[#0f1f2e]/80">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Let&apos;s build something
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            The fastest way to reach me is email, I read everything.
            Otherwise GitHub, LinkedIn, or X all work.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {/* Email */}
            <a href={`mailto:${email}`} className={pillBase}>
              <svg
                className={iconPill}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Email me
            </a>

            {/* Resume */}
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              className={pillBase}
            >
              <svg
                className={iconPill}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M8 13h8M8 17h8" />
              </svg>
              Resume
            </a>

            {/* GitHub */}
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className={pillBase}
              aria-label="GitHub"
            >
              <svg
                className={iconPill}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.59 1.21 3.22.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.52.4.35.75 1.02.75 2.06v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub
            </a>

            {/* LinkedIn */}
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className={pillBase}
              aria-label="LinkedIn"
            >
              <svg
                className={iconPill}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.98V9h2.95v9.5ZM6.45 7.7a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19 18.5h-2.95v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.7H9.8V9h2.83v1.3h.04c.39-.74 1.36-1.53 2.8-1.53 2.99 0 3.54 1.97 3.54 4.54v5.19Z" />
              </svg>
              LinkedIn
            </a>

            {/* X */}
            <a
              href={x}
              target="_blank"
              rel="noreferrer"
              className={pillBase}
              aria-label="X"
            >
              <svg
                className={iconPill}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.36L5.6 22H2.47l7.25-8.29L1.8 2h6.4l4.43 6.77L18.9 2Zm-1.1 17.85h1.73L7.28 4.04H5.42L17.8 19.85Z" />
              </svg>
              X
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}