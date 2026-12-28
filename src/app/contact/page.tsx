import { HomeLead } from "@/components/selectors";
import { Breadcrumb } from "@/components/shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Contact", "Book a consultation or discuss your project with Digitalpreneurship. Upfront quotes after scoping, serving India and worldwide.", "/contact/");

export default function Contact() {
  const whatsapp = process.env.STUDIO_WHATSAPP?.replace(/\D/g, "");
  return <section className="page-intro contact-section"><div className="shell">
    <Breadcrumb label="Contact" />
    <div className="contact-grid">
      <div><h1>Let’s talk about your project.</h1>
        <p className="lead">Book a consultation or share your goals to get a clear, upfront quote.</p>
        <div className="action-row">
          {process.env.STUDIO_EMAIL && <a className="text-link" href={`mailto:${process.env.STUDIO_EMAIL}`}>{process.env.STUDIO_EMAIL}</a>}
          {whatsapp && <a className="action" href={`https://wa.me/${whatsapp}`}>Chat on WhatsApp ↗</a>}
        </div>
      </div>
      <HomeLead />
    </div>
  </div></section>;
}
