import { CursorGlow } from "@/components/cursor-glow";
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LocationClock } from "@/components/location-clock";

export const metadata: Metadata = {
  title: "Bobby | AI Developer & Full Stack Developer",
  description:
    "Premium portfolio of Bobby, an AI Developer, Full Stack Developer, and CS student building practical AI tools and modern web applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative min-h-screen text-foreground">

            {/*  Light Mode Background */}
            <div
              className="fixed inset-0 -z-10 dark:hidden"
              style={{
                background:
                  "radial-gradient(ellipse 75% 55% at 0% 0%, #89f1f8 10%, transparent 60%), radial-gradient(ellipse 60% 50% at 100% 10%, #89f1f8 10%, transparent 55%), radial-gradient(ellipse 70% 60% at 50% 20%, #ffffff 0%, transparent 60%), linear-gradient(to bottom, transparent 60%, #ffffff 100%), #ffffff",
              }}
            />

            {/*  Dark Mode Background */}
            <div
              className="fixed inset-0 -z-10 hidden dark:block"
              style={{
                background:
                  "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.16) 1px, transparent 1.5px), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.10) 1px, transparent 1.5px), radial-gradient(circle at 60% 20%, rgba(255,255,255,0.12) 1px, transparent 1.5px), linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px), #020617",
                backgroundSize:
                  "220px 220px, 320px 320px, 260px 260px, 42px 42px, 42px 42px, auto",
              }}
            />

            {/* Effects */}
            <CursorGlow />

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