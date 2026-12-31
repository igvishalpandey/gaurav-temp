import { ReadingProgress } from "./studio-motion";
import { ContactDetails } from "./contact-details";
import { Schema } from "./schema";
import { siteOrigin } from "@/lib/metadata";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { brand, regions } from "@/data/site";
import { privatePreview } from "@/lib/preview";
import { SiteNavigation } from "./site-navigation";

export function Brand() {
  return <Link className="brand" href="/" aria-label={`${brand} home`}><Image src="/images/digitalpreneurship.png" width={200} height={50} alt={brand} unoptimized /></Link>;
}

export function Header() {
  return <header className="site-header">
    {/* Keep the source PNG intact. Its opaque black matte hides the near-black wordmark. */}
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <filter id="wordmark-matte" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1 0 29 0 0" />
      </filter>
    </svg>
    <div className="shell header-row"><Brand /><SiteNavigation review={privatePreview} /></div><ReadingProgress /></header>;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-invite"><h2>What are your <em>marketing goals?</em></h2><Link href="/contact/" className="action">Start a project <ArrowUpRight aria-hidden size={18} /></Link></div>
        <div className="footer-grid">
          <div><Brand /><p>Digital marketing & automation.<br />Designed around how you work.</p></div>
          <nav aria-label="Explore"><h2>Explore</h2><Link href="/our-story/">Our Story</Link><Link href="/services/">Services</Link><Link href="/projects/">Projects</Link><Link href="/products/">Products</Link><Link href="/ai-agents/">AI automation</Link></nav>
          <nav aria-label="Areas we serve"><h2>Areas we serve</h2>{Object.entries(regions).map(([path, region]) => <Link href={`/${path}/`} key={path}>{region.label}</Link>)}</nav>
          <div className="footer-contact"><h2>Get in touch</h2><Link href="/contact/">Start a project <ArrowUpRight size={14} aria-hidden /></Link>
            <ContactDetails />
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {brand}</span><Link href="/privacy/">Privacy</Link></div>
      </div>
    </footer>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="text-link" href={href}>{children}<ArrowUpRight size={17} aria-hidden /></Link>;
}

export { Action } from "./shell-actions";

export function Breadcrumb({ label, parent }: { label: string; parent?: { label: string; href: string } }) {
  const trail = [{ label: "Home", href: "/" }, ...(parent ? [parent] : []), { label, href: "" }];
  return <nav className="breadcrumb" aria-label="Breadcrumb"><ol>
    <li><Link href="/">Home</Link></li>
    {parent && <li><Link href={parent.href}>{parent.label}</Link></li>}
    <li aria-current="page">{label}</li>
  </ol>
    <Schema value={{ "@type": "BreadcrumbList", itemListElement: trail.map(({ label, href }, index) => ({
      "@type": "ListItem", position: index + 1, name: label,
      ...(href && { item: new URL(href, siteOrigin).href }),
    })) }} />
  </nav>;
}

export function PageIntro({ label, title, children, actions, aside, parent }: {
  label: string; title: string; children: React.ReactNode; actions?: React.ReactNode; aside?: React.ReactNode; parent?: { label: string; href: string };
}) {
  return <section className="page-intro"><div className="shell">
    <Breadcrumb label={label} parent={parent} />
    <div className={aside ? "intro-split" : ""}>
      <div><p className="eyebrow">{label}</p><h1>{title}</h1><p className="lead">{children}</p>{actions && <div className="action-row">{actions}</div>}</div>
      {aside}
    </div>
  </div></section>;
}

export function SectionHeading({ label, title, children }: { label?: string; title: string; children?: React.ReactNode }) {
  return <div className="section-heading">{label && <p className="eyebrow">{label}</p>}<h2>{title}</h2>{children && <p className="lead">{children}</p>}</div>;
}
