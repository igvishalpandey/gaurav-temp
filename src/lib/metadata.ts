import type { Metadata } from "next";
import { brand } from "@/data/site";
import { privatePreview } from "./preview";

// Proposed canonical host only. It never grants permission to index.
export const siteOrigin = new URL("https://www.digitalpreneurship.com/");
const reviewMetadata: Record<string, [string, string]> = {
  "/": [
    "Digital Marketing & AI Automation Agency",
    "Marketing, technology and AI automation for growing businesses across India."
  ],
  "/our-story/": [
    "About Digitalpreneurship",
    "Meet our agency and explore our approach to customised marketing, technology and automation."
  ],
  "/services/": [
    "Digital Marketing & Technology Services",
    "Explore SEO, paid media, social media, creative design, development and business automation services."
  ],
  "/projects/": [
    "Our Work & Client Portfolio",
    "Review proposed client listings and their website or Instagram links."
  ],
  "/products/": [
    "Business Software & AI Solutions",
    "Explore tailored business software, industry solutions and security assessment options."
  ],
  "/ai-agents/": [
    "AI Agents & Business Automation",
    "Explore customised AI agents, connected workflows and automation for everyday business operations."
  ],
  "/privacy/": [
    "Privacy Policy",
    "Read our privacy policy and information about handling website enquiries."
  ],
  "/products/growth/": [
    "Growth – Marketing Management",
    "Plan content, coordinate campaigns and review marketing activity."
  ],
  "/products/vigil/": [
    "Vigil – Website Monitoring",
    "Explore website availability monitoring and incident notification requirements."
  ],
  "/products/prism/": [
    "Prism – Website Assessment",
    "Review website quality, search foundations and performance improvement priorities."
  ],
  "/products/parley/": [
    "Parley – AI Customer Support",
    "Explore AI-assisted customer conversations, enquiry capture and team handoff."
  ],
  "/products/relay/": [
    "Relay – Workflow Automation",
    "Explore connected business workflows, lead routing and process coordination."
  ],
  "/products/salonos/": [
    "SalonOS – Salon Management",
    "Explore salon appointment, customer management and staff coordination requirements."
  ],
  "/products/garageos/": [
    "GarageOS – Workshop Management",
    "Explore vehicle service records and workshop job coordination solutions."
  ],
  "/products/cleanos/": [
    "CleanOS – Cleaning Service Management",
    "Explore cleaning service bookings, team coordination and scheduling requirements."
  ],
  "/products/restaurantos/": [
    "RestaurantOS – Restaurant Management",
    "Explore digital menu and reservation enquiry solutions for restaurants."
  ],
  "/products/rampart/": [
    "Rampart – Security Assessment",
    "Discuss a scoped review of business security requirements and priorities."
  ],
  "/products/gauntlet/": [
    "Gauntlet – Security Testing",
    "Explore authorised security testing and reporting within an agreed scope."
  ],
  "/products/probe/": [
    "Probe – Vulnerability Review",
    "Identify vulnerability assessment requirements and practical review priorities."
  ],
  "/products/perimeter/": [
    "Perimeter – Exposure Review",
    "Explore authorised reviews of publicly accessible business systems."
  ],
  "/products/verity/": [
    "Verity – Security Controls Review",
    "Review existing security safeguards and identify improvement priorities."
  ],
  "/products/herald/": [
    "Herald – Security Advisories",
    "Explore relevant security advisories and review planning for your technology."
  ],
  "/contact/": [
    "Contact Our Digital Marketing Team",
    "Request a consultation about digital marketing, technology or AI automation."
  ]
};

export function pageMetadata(title: string, description: string, path: string): Metadata {
  if (privatePreview && reviewMetadata[path]) [title, description] = reviewMetadata[path];
  const formatted = title.includes(brand) ? title : `${title} | ${brand}`;
  const url = new URL(path, siteOrigin).href;
  return {
    title: { absolute: formatted },
    description,
    alternates: { canonical: url },
    openGraph: { title: formatted, description, url, type: "website", siteName: brand },
    twitter: { card: "summary_large_image", title: formatted, description },
    robots: { index: false, follow: false },
  };
}
