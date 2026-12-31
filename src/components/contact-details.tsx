import { contact } from "@/lib/contact";

export function ContactDetails() {
  if (!contact) return null;
  const { email, phone, whatsapp, address, hours, area } = contact;
  return <address className="contact-details">
    <strong>Details awaiting confirmation</strong>
    <a href={`mailto:${email}`}>{email}</a>
    <a href={`tel:${phone.replace(/ /g, "")}`}>{phone}</a>
    <a href={`https://wa.me/${whatsapp}`}>Chat on WhatsApp ↗</a>
    <span>{address}</span><span>{hours}</span><span>Service area · {area}</span>
  </address>;
}
