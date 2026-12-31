import { privatePreview } from "@/lib/preview";
import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/shell";
import { brand } from "@/data/site";
import { siteOrigin } from "@/lib/metadata";

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: { default: brand, template: `%s | ${brand}` },
  description: "Digital marketing, technology and AI automation for growing businesses.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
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
