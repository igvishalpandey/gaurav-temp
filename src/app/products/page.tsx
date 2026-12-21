import { Action, PageIntro, SectionHeading, TextLink } from "@/components/shell";
import { ChatDemo, AgentDemo } from "@/components/demo";
import { ProductCatalog, TierPreview } from "@/components/selectors";
import { LeadForm } from "@/components/lead-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Products", "Explore studio software, industry systems and managed security offerings.", "/products/");

export default function ProductsPage() {
  return <>
    <PageIntro label="Products" title="Software and systems for everyday work" actions={<><Action href="#catalog">Browse products</Action><Action href="#consultation" secondary>Request a consultation</Action></>}>Explore tools for marketing, customer conversations, routine workflows and industry-specific operations.</PageIntro>
    <section className="section section-compact"><div className="shell split"><div><SectionHeading label="Growth" title="Plan your marketing in one place">Start with a channel review, then put publishing, ads and reporting on a shared calendar.</SectionHeading><TextLink href="/products/growth/">Explore Growth</TextLink></div><TierPreview /></div></section>
    <section className="section tint"><div className="shell split"><div><SectionHeading label="Parley" title="Help customers get an answer sooner">Handle common questions and send conversations to your team when a person needs to take over.</SectionHeading><TextLink href="/products/parley/">Explore Parley</TextLink></div><ChatDemo /></div></section>
    <section className="section"><div className="shell split"><div><SectionHeading label="AI automation" title="Connect the tools you already use">Move repeat work between inboxes, business systems and your team’s approval steps.</SectionHeading><TextLink href="/ai-agents/">Explore AI automation</TextLink></div><AgentDemo /></div></section>
    <section className="section tint" id="catalog"><div className="shell"><SectionHeading label="Catalog" title="Choose a product category" /><ProductCatalog /></div></section>
    <section className="section contact-section" id="consultation"><div className="shell contact-grid"><SectionHeading label="Product enquiries" title="Find the right tool for your team">Tell us how you work today and what you’d like to make easier.</SectionHeading><LeadForm intent="product" /></div></section>
  </>;
}
