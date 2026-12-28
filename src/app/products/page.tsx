import { Action, PageIntro, SectionHeading, TextLink } from "@/components/shell";
import { ChatDemo, AgentDemo } from "@/components/demo";
import { ProductCatalog, TierPreview } from "@/components/selectors";
import { LeadForm } from "@/components/lead-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Products", "Explore software, industry systems and managed security tools from Digitalpreneurship. Upfront quotes provided after consultation.", "/products/");

export default function ProductsPage() {
  return <>
    <PageIntro label="Products" title="Tools built for everyday business" actions={<><Action href="#catalog">Browse products</Action><Action href="#consultation" secondary>Book a consultation</Action></>}>Ready-to-configure tools for marketing, customer chat, routine workflows, industry operations and security—quoted clearly after a consultation.</PageIntro>
    <section className="section section-compact"><div className="shell split"><div><SectionHeading label="Growth" title="Run your marketing from one place">Start with a channel review, then put publishing, ads and reporting on a shared calendar.</SectionHeading><TextLink href="/products/growth/">Explore Growth</TextLink></div><TierPreview /></div></section>
    <section className="section tint"><div className="shell split"><div><SectionHeading label="Parley" title="Reply to customers faster">Handle common questions and send conversations to your team when a person needs to take over.</SectionHeading><TextLink href="/products/parley/">Explore Parley</TextLink></div><ChatDemo /></div></section>
    <section className="section"><div className="shell split"><div><SectionHeading label="AI automation" title="Connect the tools you already use">Move repeat work between inboxes, business systems and your team’s approval steps.</SectionHeading><TextLink href="/ai-agents/">Explore AI automation</TextLink></div><AgentDemo /></div></section>
    <section className="section tint" id="catalog"><div className="shell"><SectionHeading label="Catalogue" title="Choose a product category" /><ProductCatalog /></div></section>
    <section className="section contact-section" id="consultation"><div className="shell contact-grid"><SectionHeading label="Product enquiries" title="Find the right tool for your team">Tell us how you work today and book a consultation for a tailored quote.</SectionHeading><LeadForm intent="product" /></div></section>
  </>;
}
