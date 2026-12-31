import { siteOrigin } from "@/lib/metadata";
import { brand } from "@/data/site";
import { privatePreview } from "@/lib/preview";

export function Schema({ value }: { value: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...value }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function BusinessSchema({ services }: { services?: string[] }) {
  if (!privatePreview) return null;
  const id = new URL("#organization", siteOrigin).href;
  if (services) return <Schema value={{ "@graph": services.map(name => ({
    "@type": "Service", name, provider: { "@id": id },
  })) }} />;
  return <Schema value={{
    "@type": "Organization", "@id": id, name: brand, url: siteOrigin.href,
    logo: new URL("/images/digitalpreneurship.png", siteOrigin).href,
  }} />;
}
