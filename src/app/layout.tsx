import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://five-worlds.psyverse.fun"),
  title: "Five Worlds · 五世界 — How human reality really works",
  description:
    "Human reality is not one world. It is a layered interaction between five — Physical, Biological, Mental, Computational, Social. Explore the framework. Classify any problem.",
  keywords: [
    "Five Worlds",
    "五世界",
    "philosophy of reality",
    "ontology",
    "consciousness",
    "AI civilization",
    "Gewenbo",
    "Psyverse",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    title: "Five Worlds · 五世界",
    description: "Physical · Biological · Mental · Computational · Social. Reality is not one thing.",
    url: "https://five-worlds.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Five Worlds · 五世界",
    description: "Physical · Biological · Mental · Computational · Social. Reality is not one thing.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#07070a" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
