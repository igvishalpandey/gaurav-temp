import { BusinessSchema } from "@/components/schema";
import { Action, PageIntro, SectionHeading, TextLink } from "@/components/shell";
import { LeadForm } from "@/components/lead-form";
import { enquiryOptions, serviceGroups } from "@/data/services";
import { privatePreview } from "@/lib/preview";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Digital Marketing & Technology Services", "Explore digital marketing, automation, design, development, strategy and ongoing support.", "/services/");


export default async function Services({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const option = enquiryOptions.find(({ value }) => value === service)?.value;
  return <>
    <BusinessSchema services={serviceGroups.flatMap(group => group.items.map(item => item.title))} />
    <PageIntro label="Services" title={privatePreview ? "Digital solutions. Real business focus." : "Digital marketing and technology services"} actions={<><Action href="#enquiry">Request a consultation</Action><Action href="/products/" secondary>See our products</Action></>}>{privatePreview ? "Explore customised digital marketing, AI automation, development and technical support for your business." : "Explore services by business need, from reaching new customers to managing daily operations."}</PageIntro>
    <div className="shell"><nav className="jump-nav" aria-label="Service groups">{serviceGroups.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}</nav></div>
    {serviceGroups.map((group, index) => <section key={group.id} id={group.id} className="section section-compact"><div className="shell service-chapter">
      <SectionHeading label={`0${index + 1} / 0${serviceGroups.length}`} title={group.title}>{group.intro}</SectionHeading>
      <div className="card-grid">{group.items.map(({ id, title, description, deliverables }) => <article className="content-card" key={id}>
        <h3>{title}</h3><p>{description}</p><p className="card-note">{deliverables}</p><TextLink href={id === "ai-assistants" ? "/ai-agents/" : `/services/?service=${id}#enquiry`}>Discuss this</TextLink>
      </article>)}</div>
    </div></section>)}
    <section className="section tint"><div className="shell split"><SectionHeading label="Products" title="Explore business tools">Explore software, industry systems and managed security offerings.</SectionHeading><div className="split-action"><Action href="/products/">Explore products</Action></div></div></section>
    <section className="section contact-section" id="enquiry"><div className="shell contact-grid"><SectionHeading label="Get in touch" title="What would you like to achieve?">Choose a service and describe your priorities.</SectionHeading><LeadForm key={option} intent="service" initialOption={option} serviceOptions={enquiryOptions} /></div></section>
  </>;
}
