import Image from "next/image";
import { Action, PageIntro, SectionHeading } from "@/components/shell";
import { steps } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Our story", "How Codexure designs websites, apps and workflows around everyday business tasks.", "/our-story/");

export default function Story() {
  return <>
    <PageIntro label="Our story" title="The work behind the website" aside={
      <Image className="story-image" src="/images/workspace.webp" width={760} height={640} alt="" />
    }>A customer sends a request. Someone has to read it, assign it and follow up. At Codexure we design both sides of that experience, from the first click to the team’s next step.</PageIntro>
    <section className="section shell">
      <SectionHeading label="Our process" title="How we build together" />
      <ol className="process-grid">{steps.map((step, index) => <li key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </section>
    <section className="section tint"><div className="shell split">
      <SectionHeading title="Inside a client portal">Explore Clearpath, a concept for bringing requests, project updates and shared files together.</SectionHeading>
      <div className="split-action"><Action href="/projects/?project=clearpath#work">See Clearpath</Action></div>
    </div></section>
  </>;
}
