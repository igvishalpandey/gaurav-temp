import Image from "next/image";
import { Action, PageIntro, SectionHeading } from "@/components/shell";
import { steps } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Our story", "How Digitalpreneurship builds websites, apps and workflows with upfront quotes, on-time delivery and clear reporting.", "/our-story/");

export default function Story() {
  return <>
    <PageIntro label="Our story" title="Built for real business work" aside={
      <Image className="story-image" src="/images/workspace.webp" width={760} height={640} alt="" />
    }>A customer sends an enquiry. Someone has to read it, assign it and follow up. At Digitalpreneurship we build both sides—so your team works faster and nothing slips through.</PageIntro>
    <section className="section shell">
      <SectionHeading label="Our process" title="How we work together" />
      <ol className="process-grid">{steps.map((step, index) => <li key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </section>
    <section className="section tint"><div className="shell split">
      <SectionHeading title="Inside a client portal">Explore Clearpath, an illustrative concept showing how we organize requests, updates and files. Real client work stays confidential.</SectionHeading>
      <div className="split-action"><Action href="/projects/?project=clearpath#work">See Clearpath</Action></div>
    </div></section>
  </>;
}
