import localFont from "next/font/local";
import { privatePreview } from "@/lib/preview";
import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/shell";
import { brand } from "@/data/site";
import { siteOrigin } from "@/lib/metadata";

const jakarta = localFont({
  src: "./fonts/jakarta.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = localFont({
  src: "./fonts/fraunces-italic.woff2",
  weight: "100 900",
  style: "italic",
  variable: "--font-fraunces",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: { default: brand, template: `%s | ${brand}` },
  description: "Digital marketing, technology and AI automation for growing businesses.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {privatePreview && <aside className="review-banner">Private preview · Draft content awaiting verification · Use sample data only</aside>}
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
