
import type { Metadata } from "next";
import "./globals.css";
import "./hero-fx.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LocationClock } from "@/components/location-clock";
import { AssistantWidget } from "@/components/assistant-widget";

export const metadata: Metadata = {
  title: "Bobby Balyan - AI/ML Engineer",
  description:
    "Bobby is an AI/ML Engineer and Full Stack Developer focused on building intelligent systems with Agentic AI, LLMs, Machine Learning, Deep Learning, and Computer Vision. Exploring offline AI with Gemma, local LLMs, and RAG architectures to create practical, privacy-focused AI applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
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
          <div className="relative min-h-screen bg-[#090b0f] text-foreground">
            <LocationClock />
            <Navbar />
            <AssistantWidget />
            {children}
            <Footer />

          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
