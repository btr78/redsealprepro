import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.redsealprep.pro"),
  title: "Red Seal Practice Exams — 9 Trades, AI Tutor | RedSeal Prep Pro",
  description: "Canada's Red Seal exam prep with 1,320+ practice questions across 9 trades — Electrician, Plumber, Welder, Carpenter, Millwright, Auto, Steamfitter & more. AI tutor explains every answer. Start free.",
  keywords: "red seal practice exam, red seal practice test, certificate of qualification, electrician 309A, industrial electrician 442A, plumber 306A, welder 456A, millwright 433A, carpenter 403A, auto service technician 310S, steamfitter pipefitter 307A, tool and die maker 430A, trades exam prep",
  alternates: { canonical: "https://www.redsealprep.pro" },
  openGraph: { title: "Red Seal Practice Exams — 9 Trades, AI Tutor", description: "1,320+ realistic practice questions across 9 Red Seal trades with an AI tutor that explains every answer. Start free.", url: "https://www.redsealprep.pro", siteName: "RedSeal Prep Pro", type: "website" },
  twitter: { card: "summary_large_image", title: "Red Seal Practice Exams — 9 Trades, AI Tutor", description: "1,320+ realistic Red Seal practice questions with an AI tutor. Start free." },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#07090f",
  width: "device-width",
  initialScale: 1,
};

// AdSense loader. Absent the env var nothing is injected at all, so the site
// runs exactly as before until the account is approved and the id is set.
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        {ADSENSE_CLIENT && (
          <Script
            id="adsbygoogle-init"
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          />
        )}
      </body>
    </html>
  );
}
