import { SpinSculpture } from "@/components/studio-motion";
import Image from "next/image";
import Link from "next/link";
import { BusinessSchema } from "@/components/schema";
import { processSteps } from "@/data/review";
import { clients, ClientLinks } from "@/components/client-links";
import { serviceGroups } from "@/data/services";
import { products } from "@/data/products";
import { privatePreview } from "@/lib/preview";
import { ArrowDown, ArrowUpRight, CodeXml, Compass, Cpu, ShieldCheck, Bot, Globe2, Layers3, Megaphone } from "lucide-react";
import { Action, SectionHeading, TextLink } from "@/components/shell";
import { HomeLead } from "@/components/selectors";
import { regions } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Digital Marketing & AI Automation Agency", "Explore digital marketing, websites, applications and AI automation for growing businesses in India.", "/");

const summaries = [
  {
    "title": "Digital marketing",
    "text": "Reach people through search, social media and paid campaigns. Track which channels bring enquiries.",
    "label": "Explore digital marketing"
  },
  {
    "title": "AI & automation",
    "text": "Route enquiries, schedule follow-ups and flag requests that need a person’s attention.",
    "label": "Explore AI & automation"
  },
  {
    "title": "Websites & online stores",
    "text": "Make it easy for visitors to compare products, place orders or ask for a quote.",
    "label": "Explore websites & stores"
  },
  {
    "title": "Web & mobile apps",
    "text": "Give customers a place to book services and help your team manage requests in one place.",
    "label": "Explore app development"
  }
];

const services = [
  { icon: Megaphone, title: "Digital marketing", text: "Explore search visibility, paid campaigns, social media planning and analytics.", href: "/services/#grow" },
  { icon: Bot, title: "AI & automation", text: "Automate routine enquiries, follow-ups and admin while keeping full control.", href: "/ai-agents/" },
  { icon: Globe2, title: "Websites & design", text: "Fast, mobile-ready websites built to turn visitors into real enquiries.", href: "/services/#build" },
  { icon: Layers3, title: "Web & mobile apps", text: "Custom portals, booking systems and apps designed around how your team works.", href: "/services/?service=app#enquiry" },
];

const disciplines = [
  { icon: Megaphone, title: "Digital marketing", id: "grow" },
  { icon: Cpu, title: "AI & automation", id: "automate" },
  { icon: CodeXml, title: "Development", id: "build" },
  { icon: Compass, title: "Strategy", id: "plan" },
  { icon: ShieldCheck, title: "Support", id: "support" },
];

export default function Home() {
  const cards = services.map((item, index) => ({
    ...item,
    label: `Explore ${item.title}`,
    ...(privatePreview ? summaries[index] : {}),
  }));
  return <>
    <BusinessSchema />
    <section className="studio-intro">
      <div className="shell focus-grid">
        <div>
          <div className="hero-label">Digital agency <span /> India</div>
          <h1>{privatePreview
            ? <><span>Your business.</span>{" "}<span>Our digital</span>{" "}<em>focus.</em></>
            : <><span>Digital</span>{" "}<span>marketing for</span>{" "}<em>growing teams.</em></>}</h1>
          <p>{privatePreview ? "Customised digital marketing, technology and AI automation for growing businesses across India." : "Explore marketing, web development and AI automation for your business."}</p>
          <div className="action-row">
            <Action href="#contact">Request a consultation</Action>
            <a className="jump-services" href="#services">Explore services <ArrowDown size={17} aria-hidden /></a>
          </div>
        </div>
        <SpinSculpture>
          <Image src="/images/studio-knot.webp" alt="" width={1360} height={1360} preload unoptimized draggable={false} />
        </SpinSculpture>
      </div>
    </section>
    <nav className="disciplines" aria-label="Explore service categories">
      <div className="shell">
        {disciplines.map(({icon: Icon, title, id}) =>
          <Link key={id} href={`/services/#${id}`}><Icon aria-hidden size={25} strokeWidth={1.6} />{title}</Link>
        )}
      </div>
    </nav>

    <section className="section" id="services"><div className="shell studio-services">
      <div>
        <SectionHeading label="Our services" title="Everything your business needs to run and grow" />
        <Action href="/services/" secondary>All services</Action>
      </div>
      <div>{cards.map(({ title, text, href, icon: Icon, label }, index) => <details key={title} open={index === 0}>
        <summary><Icon aria-hidden size={26} />{title}</summary>
        <p>{text}</p><TextLink href={href}>{label}</TextLink>
      </details>)}</div>
    </div></section>

    {privatePreview && <>
      <section className="studio-numbers"><div className="shell">
        <div><p className="eyebrow">Draft totals</p><h2>Our work and services</h2></div>
        <dl>{[[clients.length, "Featured clients"], [serviceGroups.flatMap(group => group.items).length, "Digital services"], [products.length, "Business solutions"]].map(([value, label]) =>
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div></section>
      <section className="section tint"><div className="shell">
        <div className="section-row"><SectionHeading label="Pending permission" title="Selected client links" /><TextLink href="/projects/">View all clients</TextLink></div>
        <ClientLinks limit={6} />
      </div></section>
    </>}

    <section className="section process-band"><div className="shell">
      <div className="section-row"><SectionHeading label="Process" title="How we work" /><TextLink href="/our-story/">Our story</TextLink></div>
      <ol className="process-grid">{processSteps.map((step, index) => <li key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      <div className="region-strip"><div><p className="eyebrow">Areas we serve</p><h3>Explore our service areas</h3></div><div className="region-links">{Object.entries(regions).map(([path, region]) => <a href={`/${path}/`} key={path}>{path === "delhi" ? "Delhi (GK & Hauz Khas)" : region.label}<ArrowUpRight size={15} aria-hidden /></a>)}</div></div>
    </div></section>

    <section className="section contact-section" id="contact"><div className="shell contact-grid">
      <SectionHeading label="Get in touch" title={privatePreview ? "Your growth starts here" : "Ready to discuss your project?"}>Tell us about your business and what you want to achieve.</SectionHeading>
      <HomeLead review={privatePreview} />
    </div></section>
  </>;
}
