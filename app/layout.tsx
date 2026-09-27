import type { Metadata } from "next";
import "./globals.css";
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
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative min-h-screen text-foreground">

            {/*  Light Mode Background */}
            <div
              className="fixed inset-0 -z-10 dark:hidden backdrop-blur-[6px]"
              style={{
                background:
                  "radial-gradient(ellipse 75% 55% at 0% 0%, #ffffff 10%, transparent 60%), radial-gradient(ellipse 60% 50% at 100% 10%, #ffffff 10%, transparent 55%), radial-gradient(ellipse 70% 60% at 50% 20%, #EBEEEF 0%, transparent 60%), linear-gradient(to bottom, transparent 60%, rgba(225, 232, 235, 0.65) 100%), #ffffff",
              }}
            />

            {/*  Dark Mode Background */}
            <div
              className="fixed inset-0 -z-10 hidden dark:block backdrop-blur-[6px]"
              style={{
                background:
                  "radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.16) 1px, transparent 1.5px), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.10) 1px, transparent 1.5px), radial-gradient(circle at 60% 20%, rgba(255,255,255,0.12) 1px, transparent 1.5px), linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px), #020617",
                backgroundSize:
                  "220px 220px, 320px 320px, 260px 260px, 42px 42px, 42px 42px, auto",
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