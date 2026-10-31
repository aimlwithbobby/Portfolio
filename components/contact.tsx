"use client";

import {
  ArrowUpRight,
  Mail,
  FileText,
  Github,
  Linkedin,
  MessageCircle,
} from "lucide-react";

const email = "bobbybalyanaiml@gmail.com";
const resume =
  "https://drive.google.com/file/d/1Lg46jZ9nSFIbWJE5h0HwLz_D8VUG8pRL/view?usp=sharing";
const github = "https://github.com/aimlwithbobby";
const linkedin = "https://www.linkedin.com/in/bobbybalyan";
const x = "https://x.com/_bobbybalyan";
const whatsapp = "https://wa.me/919256792631";

const linkClass =
  "inline-flex items-center gap-1.5 text-sm text-neutral-600 transition-colors hover:text-[#045B96]";

export function Contact() {
  return (
    <section id="contact" className="w-full py-10 sm:py-14">
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-1">
        <div className="hidden md:block" />

        <div className="ml-auto w-full max-w-[570px] border border-neutral-200 bg-neutral-100 p-6 text-neutral-900 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">
            Contact
          </p>

          <h2 className="mt-5 font-['Archivo',sans-serif] text-3xl font-normal leading-tight tracking-tight sm:text-4xl">
            Let&apos;s build
            <br />
            something meaningful.
          </h2>

          <p className="mt-4 max-w-md text-sm leading-6 text-neutral-600">
            Have an idea, a project, or an opportunity? I&apos;m always
            happy to connect and discuss interesting work.
          </p>

          {/* Email */}
          <div className="mt-7 border-t border-neutral-200 pt-5">
            <p className="mb-2 text-xs text-neutral-500">Email</p>

            <a
              href={`mailto:${email}`}
              className="inline-flex max-w-full items-center gap-2 break-all text-sm font-medium text-[#045B96] underline decoration-[#045B96]/40 underline-offset-4 transition-colors hover:decoration-[#045B96] sm:text-base"
            >
              <Mail size={16} className="shrink-0" strokeWidth={1.7} />
              {email}
              <ArrowUpRight size={15} className="shrink-0" />
            </a>
          </div>

          {/* Hiring note */}
          <div className="mt-8 border-t border-neutral-200 pt-6">
            <h3 className="text-lg font-semibold tracking-tight">
              Open to ML &amp; Data Science roles
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-600">
              I&apos;m looking for a full-time opportunity as an ML Engineer
              or Data Scientist. I&apos;m open to remote roles and excited
              to contribute to meaningful, real-world projects.
            </p>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("ML Engineer / Data Scientist Opportunity")}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#045B96] transition-colors hover:text-blue-800"
            >
              Send me an email
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 border-t border-neutral-200 pt-5">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <Github size={15} />
              GitHub
              <ArrowUpRight size={12} />
            </a>

            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <Linkedin size={15} />
              LinkedIn
              <ArrowUpRight size={12} />
            </a>

            <a
              href={x}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <span className="text-sm">𝕏</span>
              X
              <ArrowUpRight size={12} />
            </a>

            {/* WhatsApp */}
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <MessageCircle size={15} />
              WhatsApp
              <ArrowUpRight size={12} />
            </a>

            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <FileText size={15} />
              Resume
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}