import { WorkReel } from "@/components/work-reel";
import { ArrowUpRight, Bot, Globe2, Layers3, ShoppingBag } from "lucide-react";
import { Action, SectionHeading, TextLink } from "@/components/shell";
import { HomeLead } from "@/components/selectors";
import { ProjectCard } from "@/components/project-card";
import { projectCategories, projects } from "@/data/projects";
import { regions, steps } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Digital Marketing, Web & App Studio", "Websites, apps, e-commerce and automation for small businesses in Indirapuram, Delhi-NCR, India and worldwide. Clear quotes, on-time delivery.", "/");

const services = [
  { icon: Globe2, title: "Websites & design", text: "Fast, mobile-ready websites built to turn visitors into real enquiries.", href: "/services/#build" },
  { icon: Layers3, title: "Web & mobile apps", text: "Custom portals, booking systems and apps designed around how your team works.", href: "/services/?service=app#enquiry" },
  { icon: ShoppingBag, title: "E-commerce", text: "Online stores built for simple browsing, smooth checkout and easy order tracking.", href: "/services/?service=commerce#enquiry" },
  { icon: Bot, title: "AI & automation", text: "Automate routine enquiries, follow-ups and admin while keeping full control.", href: "/ai-agents/" },
];

export default function Home() {
  return <>
    <section className="studio-intro">
      <div className="shell">
        <h1>Built for growing<br /><em>businesses.</em></h1>
        <p>Websites, apps, e-commerce and automation with upfront quotes, on-time delivery and clear reporting on results.</p>
        <Action href="#contact">Talk to our team</Action>
      </div>
      <WorkReel />
    </section>

    <section className="section" id="services"><div className="shell studio-services">
      <SectionHeading label="Our services" title="Everything your business needs to run and grow" />
      <div>{services.map(({ title, text, href, icon: Icon }, index) => <details key={title} open={index === 0}>
        <summary><Icon aria-hidden size={26} />{title}</summary>
        <p>{text}</p><TextLink href={href}>Explore {title}</TextLink>
      </details>)}</div>
    </div></section>

    <section className="studio-numbers"><div className="shell">
      <div><p className="eyebrow">Inside the portfolio</p><h2>Explore our concepts</h2></div>
      <dl>{[[projects.length, "Design concepts"], [projectCategories.length, "Industries"], [services.length, "Core services"]].map(([value, label]) =>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div></section>

    <section className="section tint"><div className="shell">
      <div className="section-row"><SectionHeading label="Project gallery" title="Illustrative concepts" /><TextLink href="/projects/">View all projects</TextLink></div>
      <div className="project-grid">{projects.slice(0, 6).map((project) => <ProjectCard key={project.id} project={project} />)}</div>
    </div></section>

    <section className="section"><div className="shell">
      <div className="section-row"><SectionHeading label="Process" title="How we work" /><TextLink href="/our-story/">Our story</TextLink></div>
      <ol className="process-grid">{steps.map((step, index) => <li key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      <div className="region-strip"><div><p className="eyebrow">Areas we serve</p><h3>Serving Indirapuram, Delhi-NCR, India & worldwide</h3></div><div className="region-links">{Object.entries(regions).map(([path, region]) => <a href={`/${path}/`} key={path}>{path === "delhi" ? "Delhi (GK & Hauz Khas)" : region.label}<ArrowUpRight size={15} aria-hidden /></a>)}</div></div>
    </div></section>

    <section className="section contact-section" id="contact"><div className="shell contact-grid">
      <SectionHeading label="Get in touch" title="Ready to discuss your project?">Book a consultation to review your goals and get a clear, upfront quote before any work begins.</SectionHeading>
      <HomeLead />
    </div></section>
  </>;
}
