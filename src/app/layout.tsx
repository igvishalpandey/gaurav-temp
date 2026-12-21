import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/shell";
import { brand } from "@/data/site";
import { siteOrigin } from "@/lib/metadata";

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: { default: brand, template: `%s | ${brand}` },
  description: "A digital studio for websites, apps and business automation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
