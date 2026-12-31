import { ContactDetails } from "@/components/contact-details";
import { privatePreview } from "@/lib/preview";
import { HomeLead } from "@/components/selectors";
import { Breadcrumb } from "@/components/shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Contact", "Request a consultation about your marketing, website or automation needs.", "/contact/");

export default function Contact() {
  return <section className="page-intro contact-section"><div className="shell">
    <Breadcrumb label="Contact" />
    <div className="contact-grid">
      <div><h1>{privatePreview ? "Your next chapter starts here." : "Let’s talk about your project."}</h1>
        <p className="lead">{privatePreview ? "Share your business goals with us. Together, we will explore the right digital solutions for your next step." : "Request a consultation or share your project goals."}</p>
        <ContactDetails />
      </div>
      <HomeLead review={privatePreview} />
    </div>
  </div></section>;
}
