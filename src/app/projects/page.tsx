import { Action, PageIntro } from "@/components/shell";
import { clients, ClientLinks } from "@/components/client-links";
import { privatePreview } from "@/lib/preview";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Our Work", "Discuss a project with our team or explore digital marketing, design and development services.", "/projects/");

export default function Projects() {
  return <>
    <PageIntro label="Our Work" title={privatePreview ? "Different brands. Shared ambitions." : "Have a project in mind?"}
      actions={<><Action href="/services/#enquiry">Discuss a project</Action><Action href="/services/" secondary>Explore services</Action></>}>
      {privatePreview ? "Proposed listings for review. Client permissions are pending." : "Tell us what you want to achieve and which services you’re interested in."}
    </PageIntro>
    {privatePreview && <section id="work" aria-label="Proposed clients" className="section shell"><p className="eyebrow">{clients.length} proposed client links</p><ClientLinks /></section>}
  </>;
}
