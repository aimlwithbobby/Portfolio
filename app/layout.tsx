import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import "./hero-fx.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SiteChrome } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Bobby | AIML Engineer",
  description:
    "Bobby is an AI/ML Engineer and Full Stack Developer focused on building intelligent systems with Agentic AI, LLMs, Machine Learning, Deep Learning, and Computer Vision. Exploring offline AI with Gemma, local LLMs, and RAG architectures to create practical, privacy-focused AI applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Instrument+Serif&display=swap"
        />
      </head>
      <body>
        <ThemeProvider>
          <div className="relative min-h-screen text-foreground">
            <div
              className="pointer-events-none fixed inset-0 -z-10 backdrop-blur-[6px]"
              style={{
                background:
                  "radial-gradient(ellipse 75% 55% at 0% 0%, rgba(245, 140, 90, 0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 100% 10%, rgba(238, 198, 151, 0.12) 0%, transparent 55%), linear-gradient(to bottom, #faf8f3 0%, #f9f7f2 100%)",
              }}
            />

            <Suspense fallback={null}>
              <SiteChrome>
                <Navbar />
              </SiteChrome>
            </Suspense>

            {children}

            <Suspense fallback={null}>
              <SiteChrome>
                <Footer />
              </SiteChrome>
            </Suspense>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

