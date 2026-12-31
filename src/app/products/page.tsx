import { privatePreview } from "@/lib/preview";
import { productDrafts, tiers } from "@/data/review";
import { Action, PageIntro, SectionHeading, TextLink } from "@/components/shell";
import { ChatDemo, AgentDemo } from "@/components/demo";
import { ProductCatalog, TierPreview } from "@/components/selectors";
import { LeadForm } from "@/components/lead-form";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Products", "Explore software, industry systems and managed security tools from Digitalpreneurship.", "/products/");

export default function ProductsPage() {
  return <>
    <PageIntro label="Products" title="Tools built for everyday business" actions={<><Action href="#catalog">Browse products</Action><Action href="#consultation" secondary>Request a consultation</Action></>}>Browse software, industry systems and security services by category.</PageIntro>
    {privatePreview && <>
    <section className="section section-compact"><div className="shell split"><div><SectionHeading label="Growth" title="Run your marketing from one place">Start with a channel review, then put publishing, ads and reporting on a shared calendar.</SectionHeading><TextLink href="/products/growth/">Explore Growth</TextLink></div><TierPreview tiers={tiers} /></div></section>
    <section className="section tint"><div className="shell split"><div><SectionHeading label="Parley" title="Reply to customers faster">Handle common questions and send conversations to your team when a person needs to take over.</SectionHeading><TextLink href="/products/parley/">Explore Parley</TextLink></div><ChatDemo /></div></section>
    <section className="section"><div className="shell split"><div><SectionHeading label="AI automation" title="Connect the tools you already use">Move repeat work between inboxes, business systems and your team’s approval steps.</SectionHeading><TextLink href="/ai-agents/">Explore AI automation</TextLink></div><AgentDemo /></div></section>
    </>}
    <section className="section tint" id="catalog"><div className="shell"><SectionHeading label="Catalogue" title="Choose a product category" /><ProductCatalog descriptions={Object.fromEntries(Object.entries(productDrafts).map(([slug, draft]) => [slug, draft.description]))} /></div></section>
    <section className="section contact-section" id="consultation"><div className="shell contact-grid"><SectionHeading label="Product enquiries" title="Find the right tool for your team">Tell us about your current workflow and what you need.</SectionHeading><LeadForm intent="product" /></div></section>
  </>;
}
