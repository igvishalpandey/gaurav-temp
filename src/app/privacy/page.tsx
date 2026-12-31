import { privatePreview } from "@/lib/preview";
import { Action, PageIntro } from "@/components/shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Privacy", "How this site handles enquiry information.", "/privacy/");

export default function Privacy() {
  return <>
    <PageIntro label="Privacy" title="Your information and privacy">This site is for local testing. Use sample information only. Submissions are not sent to a business inbox.</PageIntro>
    <section className="section shell prose">
      <h2>Local form tests</h2>
      <p>The application checks the sample fields and temporarily counts attempts using a hash of the email address. It does not save enquiry records or send analytics.</p>
      {privatePreview && <>
        <h2>Draft notice for review</h2>
        <p>This proposed wording requires legal approval before use.</p>
        <h3>How we use enquiry information</h3><p>We use submitted contact details and project information to respond to enquiries and discuss requested services.</p>
        <h3>Questions about your information</h3><p>Contact us at contact@digitalpreneurship.com with privacy questions. Please avoid submitting sensitive information in enquiry forms.</p>
      </>}
      <Action href="/contact/">Contact our team</Action>
    </section>
  </>;
}
