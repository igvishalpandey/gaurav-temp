import { processSteps } from "@/data/review";
import { privatePreview } from "@/lib/preview";
import Image from "next/image";
import { Action, PageIntro, SectionHeading } from "@/components/shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Our story", "Explore our approach to planning, design, marketing and automation.", "/our-story/");

export default function Story() {
  return <>
    <PageIntro label="Our story" title={privatePreview ? "Your growth. Our purpose." : "Our approach to digital work"} aside={
      <Image className="story-image" src="/images/workspace.webp" width={760} height={640} alt="" />
    }>{privatePreview ? "We help businesses across India connect marketing, technology and AI automation through customised solutions." : "Explore how we approach marketing, websites and automation for growing businesses."}</PageIntro>
    <section className="section shell">
      <SectionHeading label="Our process" title="How we work together" />
      <ol className="process-grid">{processSteps.map((step, index) => <li key={step.title}><span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
    </section>
    {privatePreview && <section className="section tint"><div className="shell split">
      <SectionHeading title="Explore our client portfolio" />
      <Action href="/projects/">Explore our work</Action>
    </div></section>}
  </>;
}
