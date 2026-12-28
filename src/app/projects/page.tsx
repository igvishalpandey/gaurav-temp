import { Action, PageIntro, SectionHeading } from "@/components/shell";
import { ProjectGallery } from "@/components/project-gallery";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Projects", "Browse 17 illustrative website, app and e-commerce concepts across six industries by Digitalpreneurship.", "/projects/");

export default async function Projects({ searchParams }: { searchParams: Promise<{ project?: string }> }) {
  const { project } = await searchParams;
  const selected = projects.find(({ id }) => id === project);
  return <>
    <PageIntro label="Projects" title="Explore what we can build">Browse website, store and app concepts across six industries. Real client work stays confidential—these show how we structure every build.</PageIntro>
    <section id="work" className="section section-compact"><div className="shell"><ProjectGallery key={selected?.id ?? "all"} selected={selected} /></div></section>
    <section className="section contact-section"><div className="shell split"><SectionHeading title="Have a project in mind?" /><div className="action-row"><Action href="/services/#enquiry">Talk to our team</Action><Action href="/services/" secondary>See our services</Action></div></div></section>
  </>;
}
