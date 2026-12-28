import { Action, PageIntro } from "@/components/shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy", "How this site handles enquiry information.", "/privacy/", false);

export default function Privacy() {
  return <>
    <PageIntro label="Privacy" title="Enquiry information">The enquiry forms collect contact details and the information you choose to include in your request.</PageIntro>
    <section className="section section-compact"><div className="shell prose">
      <h2>How requests are handled</h2>
      <p>We use the details you submit solely to review and respond to your enquiry.</p>
      <h2>Questions about your information</h2>
      <p>Contact us to ask about, update or remove a previous enquiry. Please avoid sharing sensitive personal information we do not need.</p>
      <Action href="/#contact">Contact the studio</Action>
    </div></section>
  </>;
}
