import { privatePreview } from "@/lib/preview";
import { Action, PageIntro, SectionHeading } from "@/components/shell";
import { AgentDemo } from "@/components/demo";
import { IndustrySelector } from "@/components/selectors";
import { LeadForm } from "@/components/lead-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("AI Automation", "Design and integrate business workflows for customer support, administration and operations.", "/ai-agents/");

const capabilities = [
  ["Support enquiries", "Answer routine questions and route exceptions to your team."],
  ["Lead intake", "Gather the information your team needs for a useful first response."],
  ["Document intake", "Extract routine information for review inside your existing tools."],
  ["Internal knowledge", "Help team members find the relevant policy or process information."],
  ["Workflow coordination", "Move approved information between the tools your team uses."],
  ["Reporting", "Summarize routine activity and bring exceptions to the right people."],
];

const faqs = [
  ["What should we automate first?", "Start with a frequent, well-defined task that has clear rules and an owner who can review how it works."],
  ["Can this connect to our existing tools?", "We review available APIs and exports during discovery and confirm which connections are practical."],
  ["How does my team stay in control?", "Define what the workflow may do and keep human review for sensitive decisions or ambiguous cases."],
  ["What happens if a request falls outside the workflow?", "The workflow can route the request, context and reason for escalation to the appropriate person."],
  ["Which languages are supported?", "Language coverage depends on the content, channel and workflow. We test the languages agreed during discovery."],
  ["How much does a first workflow cost?", "Request a consultation to discuss the workflow and integrations."],
];

export default function AiAgents() {
  return <>
    <PageIntro label="AI Automation" title={privatePreview ? "Automate smarter. Grow stronger." : "Automate repeat work in your business"} aside={<AgentDemo />} actions={<><Action href="#consultation">Talk to our team</Action><Action href="#capabilities" secondary>Explore use cases</Action></>}>{privatePreview ? "Simplify repetitive tasks, connect your business systems and empower your team with customised AI agents and intelligent automation solutions." : "Explore example workflows and decide where your team needs to review decisions."}</PageIntro>
    <section id="capabilities" className="section"><div className="shell"><SectionHeading label="Example capabilities" title="What can a workflow handle?" /><div className="card-grid">{capabilities.map(([title, description]) => <article className="content-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
    <section className="section tint"><div className="shell"><SectionHeading label="Industries" title="See how it works by industry" /><IndustrySelector /></div></section>
    <section className="section"><div className="shell"><SectionHeading title="From discovery to rollout" /><ol className="process-grid">
      <li><span>01</span><h3>Discover</h3><p>Pick a workflow and agree how to assess it.</p></li>
      <li><span>02</span><h3>Design</h3><p>Choose integrations, limits and review steps.</p></li>
      <li><span>03</span><h3>Test</h3><p>Review typical tasks and exceptions with the team.</p></li>
      <li><span>04</span><h3>Launch</h3><p>Monitor the workflow and refine the process.</p></li>
    </ol></div></section>
    <section className="section tint"><div className="shell split"><SectionHeading label="Integrations" title="Review your existing tools">We review your chat, email, CRM, spreadsheets and scheduling tools to find practical connections.</SectionHeading><SectionHeading label="Controls" title="Your team keeps oversight">Define review steps, limit access and keep an activity record for your team.</SectionHeading></div></section>
    <section className="section"><div className="shell split faq-layout"><SectionHeading title="Common questions" /><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
    <section className="section contact-section" id="consultation"><div className="shell contact-grid"><SectionHeading label="AI enquiries" title="Tell us which workflow slows you down">Share one task that takes too much time and describe where you need help.</SectionHeading><LeadForm intent="ai" /></div></section>
  </>;
}
