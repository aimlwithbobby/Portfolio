import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import "./hero-fx.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LocationClock } from "@/components/location-clock";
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
            {/* Permanent Light Mode Background */}
            <div
              className="pointer-events-none fixed inset-0 -z-10 backdrop-blur-[6px]"
              style={{
                background:
                  "radial-gradient(ellipse 75% 55% at 0% 0%, #f7f7f7 10%, transparent 60%), radial-gradient(ellipse 60% 50% at 100% 10%, #f7f7f7 10%, transparent 55%), radial-gradient(ellipse 70% 60% at 50% 20%, #f7f7f7 0%, transparent 60%), linear-gradient(to bottom, transparent 60%, rgba(133, 128, 128, 0.65) 100%), #ffffff",
              }}
            />

            <Suspense fallback={null}>
              <SiteChrome>
                <LocationClock />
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