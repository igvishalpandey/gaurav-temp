import { Action, PageIntro, SectionHeading } from "@/components/shell";
import { ProjectGallery } from "@/components/project-gallery";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Projects", "Illustrative website, application and commerce projects across six industries.", "/projects/");

export default async function Projects({ searchParams }: { searchParams: Promise<{ project?: string }> }) {
  const { project } = await searchParams;
  const selected = projects.find(({ id }) => id === project);
  return <>
    <PageIntro label="Projects" title="Our work">Browse website, store and app concepts by industry. Open a project to see what it helps people do.</PageIntro>
    <section id="work" className="section section-compact"><div className="shell"><ProjectGallery key={selected?.id ?? "all"} selected={selected} /></div></section>
    <section className="section contact-section"><div className="shell split"><SectionHeading title="Have a project in mind?" /><div className="action-row"><Action href="/services/#enquiry">Start a project</Action><Action href="/services/" secondary>See our services</Action></div></div></section>
  </>;
}
