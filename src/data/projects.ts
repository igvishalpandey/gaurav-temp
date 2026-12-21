export const projectCategories = ["Creative & media", "Business & SaaS", "E-commerce & retail", "Fintech & Web3", "Healthcare & education", "Hospitality & lifestyle"] as const;

export type Project = {
  id: string;
  title: string;
  category: typeof projectCategories[number];
  type: string;
  art: string;
  summary: string;
};

export const projects: Project[] = [
  { id: "forma", title: "Forma Studio", category: "Creative & media", type: "Studio website", art: "sage", summary: "A visual portfolio concept for a multidisciplinary studio, with project stories and a direct enquiry path." },
  { id: "common-ground", title: "Common Ground", category: "E-commerce & retail", type: "Online store", art: "sand", summary: "A homewares storefront concept with editorial collections, product discovery and a straightforward purchase journey." },
  { id: "clearpath", title: "Clearpath", category: "Business & SaaS", type: "Web app", art: "lilac", summary: "A client portal concept that brings project updates, requests and documents into one view." },
  { id: "quarry", title: "Quarry Supply", category: "Business & SaaS", type: "Business website", art: "forest", summary: "A wholesale catalog concept with product education and trade enquiry flows." },
  { id: "circuit", title: "Circuit Shop", category: "E-commerce & retail", type: "Online store", art: "slate", summary: "A specialist equipment store with collection filters and specification-led product pages." },
  { id: "paper-trail", title: "Paper Trail", category: "E-commerce & retail", type: "Online store", art: "rose", summary: "A stationery store concept that uses themed edits and gift collections for browsing." },
  { id: "good-objects", title: "Good Objects", category: "E-commerce & retail", type: "Online store", art: "ochre", summary: "A curated gifting concept with helpful product filters and business order intake." },
  { id: "still-frame", title: "Still Frame", category: "Creative & media", type: "Portfolio", art: "slate", summary: "A photography portfolio concept with story-led galleries and shoot requests." },
  { id: "field-notes", title: "Field Notes", category: "Creative & media", type: "Studio website", art: "ochre", summary: "A creative studio site concept with work samples and service descriptions." },
  { id: "ledger", title: "Ledger View", category: "Fintech & Web3", type: "Dashboard", art: "forest", summary: "An illustrative dashboard for reviewing balances and recent activity." },
  { id: "signal", title: "Signal Index", category: "Fintech & Web3", type: "Research site", art: "lilac", summary: "A research site concept with categorized briefings and descriptive charts." },
  { id: "source", title: "Source Finance", category: "Fintech & Web3", type: "Marketing site", art: "sage", summary: "A financial software site concept with clear product explanations and demo intake." },
  { id: "open-ledger", title: "Open Ledger", category: "Fintech & Web3", type: "Documentation", art: "slate", summary: "A developer documentation concept with searchable guides and examples." },
  { id: "careline", title: "Careline", category: "Healthcare & education", type: "Service portal", art: "rose", summary: "A clinic service concept that helps visitors find departments and request appointments." },
  { id: "wayfind", title: "Wayfind Learning", category: "Healthcare & education", type: "Education platform", art: "sand", summary: "A course discovery concept with filtering and admissions enquiry flows." },
  { id: "afterglow", title: "Afterglow House", category: "Hospitality & lifestyle", type: "Booking website", art: "forest", summary: "A boutique stay concept with room descriptions and availability enquiries." },
  { id: "courtyard", title: "The Courtyard", category: "Hospitality & lifestyle", type: "Venue website", art: "ochre", summary: "An event venue concept that connects room layouts and event types to a contact flow." },
];
