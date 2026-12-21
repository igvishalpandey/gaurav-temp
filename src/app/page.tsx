import { WorkReel } from "@/components/work-reel";
import { ArrowUpRight, Bot, Globe2, Layers3, ShoppingBag } from "lucide-react";
import { Action, SectionHeading, TextLink } from "@/components/shell";
import { HomeLead } from "@/components/selectors";
import { ProjectCard } from "@/components/project-card";
import { projectCategories, projects } from "@/data/projects";
import { regions, steps } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Web, App & Automation Studio", "A digital studio for business websites, applications, e-commerce and workflow automation.", "/");

const services = [
  { icon: Globe2, title: "Websites & design", text: "A clear online presence with an experience people can use on any screen.", href: "/services/#build" },
  { icon: Layers3, title: "Web & mobile apps", text: "Customer portals, internal tools and mobile experiences built around your work.", href: "/services/?service=app#enquiry" },
  { icon: ShoppingBag, title: "E-commerce", text: "Stores that make products easy to find, buy and manage.", href: "/services/?service=commerce#enquiry" },
  { icon: Bot, title: "AI & automation", text: "Give repeat work to connected workflows with clear human oversight.", href: "/ai-agents/" },
];

export default function Home() {
  return <>
    <section className="studio-intro">
      <div className="shell">
        <h1>Digital studio for<br /><em>websites &amp; apps.</em></h1>
        <p>We design online stores, build custom software and automate everyday tasks for growing businesses.</p>
        <Action href="#contact">Book a strategy call</Action>
      </div>
      <WorkReel />
    </section>

    <section className="section" id="services"><div className="shell studio-services">
      <SectionHeading label="Our services" title="From your storefront to your internal tools" />
      <div>{services.map(({ title, text, href, icon: Icon }, index) => <details key={title} open={index === 0}>
        <summary><Icon aria-hidden size={26} />{title}</summary>
        <p>{text}</p><TextLink href={href}>Explore {title}</TextLink>
      </details>)}</div>
    </div></section>

    <section className="studio-numbers"><div className="shell">
      <div><p className="eyebrow">Inside the portfolio</p><h2>Explore our work</h2></div>
      <dl>{[[projects.length, "Design concepts"], [projectCategories.length, "Industries"], [services.length, "Services"]].map(([value, label]) =>
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div></section>

    <section className="section tint"><div className="shell">
      <div className="section-row"><SectionHeading label="Project gallery" title="Selected concepts" /><TextLink href="/projects/">View all projects</TextLink></div>
      <div className="project-grid">{projects.slice(0, 6).map((project) => <ProjectCard key={project.id} project={project} />)}</div>
    </div></section>

    <section className="section"><div className="shell">
      <div className="section-row"><SectionHeading label="Process" title="How we work" /><TextLink href="/our-story/">Our story</TextLink></div>
      <ol className="process-grid">{steps.map((step, index) => <li key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      <div className="region-strip"><div><p className="eyebrow">Regional services</p><h3>Web, app and automation services across the UAE</h3></div><div className="region-links">{Object.entries(regions).map(([path, region]) => <a href={`/${path}/`} key={path}>{region.label}<ArrowUpRight size={15} aria-hidden /></a>)}</div></div>
    </div></section>

    <section className="section contact-section" id="contact"><div className="shell contact-grid">
      <SectionHeading label="Get in touch" title="Tell us what you want to build">Book a free 30-minute introduction or request a quote for a project you already have in mind.</SectionHeading>
      <HomeLead />
    </div></section>
  </>;
}
