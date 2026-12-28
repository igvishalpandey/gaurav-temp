import { Action, PageIntro, SectionHeading, TextLink } from "@/components/shell";
import { LeadForm } from "@/components/lead-form";
import { projects } from "@/data/projects";
import { serviceGroups, serviceOptions } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Services", "Planning, websites, apps, e-commerce, automation, SEO and support for growing businesses. Upfront quotes and on-time delivery.", "/services/");

const servicePrefill = { plan: "other", build: "website", automate: "automation", grow: "growth", support: "growth" } as const;

export default async function Services({ searchParams }: { searchParams: Promise<{ project?: string; service?: string }> }) {
  const { project, service } = await searchParams;
  const source = projects.find(({ id }) => id === project);
  const option = serviceOptions.find(({ value }) => value === service)?.value;
  return <>
    <PageIntro label="Services" title="Services that drive measurable work" actions={<><Action href="#enquiry">Talk to our team</Action><Action href="/products/" secondary>See our products</Action></>}>From planning to launch and ongoing support, every service is scoped clearly with upfront quotes and delivered on schedule.</PageIntro>
    <div className="shell"><nav className="jump-nav" aria-label="Service groups">{serviceGroups.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}</nav></div>
    {serviceGroups.map((group, index) => <section key={group.id} id={group.id} className="section section-compact"><div className="shell service-chapter">
      <SectionHeading label={`0${index + 1} / 0${serviceGroups.length}`} title={group.title}>{group.intro}</SectionHeading>
      <div className="card-grid">{group.items.map(([title, description, deliverables]) => <article className="content-card" key={title}>
        <h3>{title}</h3><p>{description}</p><p className="card-note">{deliverables}</p><TextLink href={group.id === "automate" && title === "AI assistants" ? "/ai-agents/" : `/services/?service=${group.id === "build" && title.includes("apps") ? "app" : group.id === "build" && title === "E-commerce" ? "commerce" : servicePrefill[group.id]}#enquiry`}>Discuss this</TextLink>
      </article>)}</div>
    </div></section>)}
    <section className="section tint"><div className="shell split"><SectionHeading label="Products" title="Ready-to-configure tools for your team">Explore software, industry systems and managed security offerings.</SectionHeading><div className="split-action"><Action href="/products/">Explore products</Action></div></div></section>
    <section className="section contact-section" id="enquiry"><div className="shell contact-grid"><SectionHeading label="Get in touch" title={source ? `Plan a project like ${source.title}` : "Tell us what you want to build"}>Share your goals to get a clear scope and upfront quote after a quick consultation.</SectionHeading><LeadForm key={`${source?.id ?? ""}:${option ?? ""}`} intent="service" initialOption={option} project={source?.id} /></div></section>
  </>;
}
