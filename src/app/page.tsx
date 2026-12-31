import { BusinessSchema } from "@/components/schema";
import { processSteps } from "@/data/review";
import { clients, ClientLinks } from "@/components/client-links";
import { serviceGroups } from "@/data/services";
import { products } from "@/data/products";
import { privatePreview } from "@/lib/preview";
import { ArrowUpRight, Bot, Globe2, Layers3, Megaphone } from "lucide-react";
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
          <h1>{privatePreview ? "Your business." : "Digital marketing"}<br /><em>{privatePreview ? "Our digital focus." : "for growing teams."}</em></h1>
          <p>{privatePreview ? "Customised digital marketing, technology and AI automation for growing businesses across India." : "Explore marketing, web development and AI automation for your business."}</p>
          <div className="action-row">
            <Action href="#contact">Request a consultation</Action>
            <TextLink href="#services">Explore services</TextLink>
          </div>
        </div>
        <svg className="focus-art" viewBox="0 0 480 460" aria-hidden="true">
          <g transform="rotate(-32 240 230)">
            {Array.from({ length: 19 }, (_, i) => (
              <ellipse key={i} cx={176 + i * 7} cy="230" rx={143 - i * 3.7} ry={203 - i * 6.2}
                fill="none" stroke="currentColor" strokeWidth={2 + i * .22} />
            ))}
            <circle cx="308" cy="230" r="56" fill="#141414" />
          </g>
        </svg>
      </div>
    </section>

    <section className="section" id="services"><div className="shell studio-services">
      <SectionHeading label="Our services" title="Everything your business needs to run and grow" />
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

    <section className="section"><div className="shell">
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
