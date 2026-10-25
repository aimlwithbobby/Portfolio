import type { Metadata } from "next";
import "./globals.css";
import "./hero-fx.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LocationClock } from "@/components/location-clock";

export const metadata: Metadata = {
  title: "Bobby - AIML Engineer",
  description:
    "Premium portfolio of Bobby, an AI Engineer, Full Stack Developer, and CS student building practical AI tools and modern web applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* fonts for the hero effects: Instrument Serif (headline) + Archivo (subtitle, variable width) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Instrument+Serif&display=swap"
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative min-h-screen text-foreground">

            {/* Light Mode Background */}
            <div
              className="fixed inset-0 -z-10 dark:hidden backdrop-blur-[6px]"
              style={{
                background:
                  "radial-gradient(ellipse 75% 55% at 0% 0%, #ffffff 10%, transparent 60%), radial-gradient(ellipse 60% 50% at 100% 10%, #ffffff 10%, transparent 55%), radial-gradient(ellipse 70% 60% at 50% 20%, #EBEEEF 0%, transparent 60%), linear-gradient(to bottom, transparent 60%, rgba(225, 232, 235, 0.65) 100%), #ffffff",
              }}
            />

           

            {/* Subtle dark-mode ambient glow */}
            <div
              className="fixed inset-0 -z-10 hidden dark:block pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 35%, rgba(255,255,255,0.025), transparent 45%)",
              }}
            />

            {/* UI */}
            <LocationClock />
            <Navbar />
            {children}
            <Footer />

          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}