import { Action, PageIntro, SectionHeading, TextLink } from "@/components/shell";
import { LeadForm } from "@/components/lead-form";
import { projects } from "@/data/projects";
import { serviceGroups } from "@/data/services";
import { serviceOptions } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Services", "Explore digital marketing, automation, design, development, strategy and ongoing support.", "/services/");


export default async function Services({ searchParams }: { searchParams: Promise<{ project?: string; service?: string }> }) {
  const { project, service } = await searchParams;
  const source = projects.find(({ id }) => id === project);
  const option = serviceOptions.find(({ value }) => value === service)?.value;
  return <>
    <PageIntro label="Services" title="Digital marketing and technology services" actions={<><Action href="#enquiry">Talk to our team</Action><Action href="/products/" secondary>See our products</Action></>}>Explore services by business need, from reaching new customers to managing daily operations.</PageIntro>
    <div className="shell"><nav className="jump-nav" aria-label="Service groups">{serviceGroups.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}</nav></div>
    {serviceGroups.map((group, index) => <section key={group.id} id={group.id} className="section section-compact"><div className="shell service-chapter">
      <SectionHeading label={`0${index + 1} / 0${serviceGroups.length}`} title={group.title}>{group.intro}</SectionHeading>
      <div className="card-grid">{group.items.map(({ id, title, description, deliverables, option }) => <article className="content-card" key={id}>
        <h3>{title}</h3><p>{description}</p><p className="card-note">{deliverables}</p><TextLink href={id === "ai-assistants" ? "/ai-agents/" : `/services/?service=${option}#enquiry`}>Discuss this</TextLink>
      </article>)}</div>
    </div></section>)}
    <section className="section tint"><div className="shell split"><SectionHeading label="Products" title="Explore business tools">Explore software, industry systems and managed security offerings.</SectionHeading><div className="split-action"><Action href="/products/">Explore products</Action></div></div></section>
    <section className="section contact-section" id="enquiry"><div className="shell contact-grid"><SectionHeading label="Get in touch" title={source ? `Plan a project like ${source.title}` : "Tell us what you want to build"}>Tell us what you want to achieve.</SectionHeading><LeadForm key={`${source?.id ?? ""}:${option ?? ""}`} intent="service" initialOption={option} project={source?.id} /></div></section>
  </>;
}
