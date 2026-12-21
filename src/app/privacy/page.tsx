import { Action, PageIntro } from "@/components/shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy", "How this site handles enquiry information.", "/privacy/", false);

export default function Privacy() {
  return <>
    <PageIntro label="Privacy" title="Enquiry information">The enquiry forms collect contact details and the information you choose to include in your request.</PageIntro>
    <section className="section section-compact"><div className="shell prose">
      <h2>How requests are handled</h2>
      <p>We use the information you submit to handle and respond to your enquiry. In local preview mode, requests are stored on the preview device. In a configured deployment, the form sends requests to the studio’s intake service.</p>
      <h2>Questions about your information</h2>
      <p>Use the contact form to ask about a previous enquiry. Avoid adding sensitive information that the studio does not need to respond.</p>
      <Action href="/#contact">Contact the studio</Action>
    </div></section>
  </>;
}
