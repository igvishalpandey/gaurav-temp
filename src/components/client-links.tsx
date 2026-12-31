import { ArrowUpRight } from "lucide-react";
import { privatePreview } from "@/lib/preview";

export const clients = privatePreview ? [
  {
    "name": "GlitchX",
    "url": "https://glitchx.co/"
  },
  {
    "name": "Alpiene Thrills",
    "url": "https://www.instagram.com/alpienethrills/"
  },
  {
    "name": "Yaro Ka Safar",
    "url": "https://yarokasafar.com/"
  },
  {
    "name": "Craft by Kanchan",
    "url": "https://www.instagram.com/craft.by.kanchan/"
  },
  {
    "name": "UK Tour 4U",
    "url": "https://www.uktour4u.in/"
  },
  {
    "name": "AVP Electrosphere",
    "url": "https://www.avpelectrosphere.in/"
  },
  {
    "name": "Partyorra",
    "url": "https://partyorra.com/"
  },
  {
    "name": "PLP Bazar",
    "url": "https://plpbazar.com/"
  },
  {
    "name": "KroEasy",
    "url": "https://kroeasy.com/"
  },
  {
    "name": "Al Ras Cars",
    "url": "https://alrascars.com/"
  },
  {
    "name": "VidyaCube",
    "url": "https://www.vidyacube.com/"
  }
] : [];

export function ClientLinks({ limit = clients.length }: { limit?: number }) {
  if (!privatePreview) return null;
  return <ul className="card-grid">
    {clients.slice(0, limit).map(({ name, url }) => <li key={url}>
      <a href={url} className="content-card client-link" target="_blank" rel="noopener noreferrer">
        <strong>{name}</strong>
        <span className="text-link">{url.includes("instagram.com") ? "Visit Instagram" : "Visit website"} <ArrowUpRight size={16} aria-hidden /></span>
      </a>
    </li>)}
  </ul>;
}
