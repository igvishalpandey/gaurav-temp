import { privatePreview } from "@/lib/preview";
import type { serviceOptions } from "./site";

type Service = {
  id: string;
  title: string;
  description: string;
  deliverables: string;
  option: (typeof serviceOptions)[number]["value"];
};

const marketingDrafts: Service[] = [
    { id: "whatsapp-marketing", title: "WhatsApp Marketing", description: "Plan messages for people who opted in and decide who will handle replies.", deliverables: "Audience segments, message drafts and a follow-up schedule", option: "growth" },
    { id: "influencer-marketing", title: "Influencer Marketing", description: "Find creators who reach your audience and agree on a campaign brief before posting.", deliverables: "Creator shortlist, campaign brief and posting schedule", option: "growth" },
    { id: "graphic-design-creatives", title: "Graphic Design & Creatives", description: "Turn a campaign idea into visuals that fit your brand and the channels you use.", deliverables: "Design concepts, social posts and ad visuals", option: "growth" },
    { id: "reels-video-marketing", title: "Reels & Video Marketing", description: "Show a product or explain a service in a short video built around one customer question.", deliverables: "Video scripts, shot lists and captioned edits", option: "growth" },
];

export const serviceGroups: { id: string; title: string; intro: string; items: Service[] }[] = [
  { id: "grow", title: "Digital Marketing", intro: "Plan how people find your business and measure enquiries.", items: [
    { id: "search-visibility", title: "Search visibility", description: "Improve site structure and give service pages a clear job.", deliverables: "Technical SEO and content structure", option: "growth" },
    { id: "local-discovery", title: "Local discovery", description: "Help nearby customers find your business in local searches.", deliverables: "Local pages and business listings", option: "growth" },
    { id: "ai-search-visibility", title: "AI search visibility", description: "Publish consistent facts and useful answers about your business.", deliverables: "Structured data and content review", option: "growth" },
    { id: "paid-campaigns", title: "Paid campaigns", description: "Connect ads to relevant landing pages and measurable goals.", deliverables: "Campaign planning and tracking", option: "growth" },
    { id: "social-media-planning", title: "Social media planning", description: "Set a sustainable publishing rhythm for the channels you use.", deliverables: "Planning, publishing and review", option: "growth" },
    { id: "content-and-copy", title: "Content and copy", description: "Explain what your business offers in clear, useful language.", deliverables: "Website and product copy", option: "growth" },
    { id: "email-marketing", title: "Email marketing", description: "Build a plan for updates and relevant follow-up messages.", deliverables: "Campaigns, segments and sequences", option: "growth" },
    { id: "analytics", title: "Analytics", description: "Measure the journeys that matter to your business.", deliverables: "Events, reporting and conversion review", option: "growth" },
    ...(privatePreview ? marketingDrafts : []),
  ] },
  { id: "automate", title: "AI & Business Automation", intro: "Cut repetitive admin and track every automated step clearly.", items: [
    { id: "ai-assistants", title: "AI assistants", description: "Design assistant workflows for common questions, intake and handoff.", deliverables: "Chat and support workflows", option: "automation" },
    { id: "chatbots", title: "Chatbots", description: "Handle frequent questions on approved customer channels.", deliverables: "FAQs, lead capture and human handoff", option: "automation" },
    { id: "workflow-integration", title: "Workflow integration", description: "Move information between tools and trigger routine tasks.", deliverables: "Spreadsheets, notifications and record updates", option: "automation" },
    { id: "crm-automation", title: "CRM automation", description: "Make lead ownership and follow-up easier to track.", deliverables: "Pipelines, assignments and reminders", option: "automation" },
    { id: "document-processing", title: "Document processing", description: "Collect structured information from routine documents for review.", deliverables: "Intake, extraction and review", option: "automation" },
  ] },
  { id: "build", title: "Design & Development", intro: "Design websites, stores and applications around your customers.", items: [
    { id: "brand-identity", title: "Brand identity", description: "Give customers a clear, recognizable impression across digital and print.", deliverables: "Logo, color, type and guidelines", option: "website" },
    { id: "ui-and-ux-design", title: "UI and UX design", description: "Test the user journey before investing in the full build.", deliverables: "User flows, wireframes and prototypes", option: "website" },
    { id: "website-development", title: "Website development", description: "Build a fast, mobile-ready website your team can easily update.", deliverables: "Business sites, content editing and enquiry flows", option: "website" },
    { id: "landing-pages", title: "Landing pages", description: "Give campaigns and launches a focused destination.", deliverables: "Campaign pages, tracking and variants", option: "website" },
    { id: "e-commerce", title: "E-commerce", description: "Online stores built for smooth checkout and simple order handling.", deliverables: "Catalogs, checkout and inventory", option: "commerce" },
    { id: "web-apps", title: "Web apps", description: "Give customers and staff browser-based tools designed around their work.", deliverables: "Client portals, booking tools and dashboards", option: "app" },
    { id: "mobile-apps", title: "Mobile apps", description: "Plan a useful mobile experience for customers or staff.", deliverables: "Mobile prototypes, releases and support", option: "app" },
    { id: "integrations", title: "Integrations", description: "Connect platforms so transactions and information move reliably.", deliverables: "API, payment and platform integrations", option: "website" },
    { id: "content-systems", title: "Content systems", description: "Make it straightforward for your team to update the site.", deliverables: "Editing workflows, templates and training", option: "website" },
  ] },
  { id: "plan", title: "Strategy & Consulting", intro: "Define what to build, what it costs and where to start.", items: [
    { id: "digital-audits", title: "Digital audits", description: "Find friction in your site, marketing or day-to-day workflows.", deliverables: "Audit findings and priority list", option: "other" },
    { id: "strategy-and-roadmaps", title: "Strategy and roadmaps", description: "Set a practical scope for the next launch or improvement.", deliverables: "Scope, milestones and estimates", option: "other" },
    { id: "technical-consulting", title: "Technical consulting", description: "Choose platforms and technical options around the work you need to do.", deliverables: "Platform review and architecture", option: "other" },
  ] },
  { id: "support", title: "Hosting, Security & Support", intro: "Plan hosting, maintenance and security reviews.", items: [
    { id: "hosting-domains-and-email", title: "Hosting, domains and email", description: "Keep the services behind your site organized and manageable.", deliverables: "Hosting, DNS and email setup", option: "support" },
    { id: "website-security-review", title: "Website security review", description: "Review safeguards and identify maintenance priorities.", deliverables: "Configuration review and backups", option: "support" },
    { id: "cloud-and-deployment", title: "Cloud and deployment", description: "Make app delivery and operational ownership predictable.", deliverables: "Build, deployment and monitoring", option: "support" },
    { id: "performance-and-accessibility", title: "Performance and accessibility", description: "Improve responsiveness and usability across devices.", deliverables: "Performance review and accessibility checks", option: "support" },
    { id: "redesigns-and-migrations", title: "Redesigns and migrations", description: "Plan a move while preserving needed content and URLs.", deliverables: "Migration planning, redirects and content transfer", option: "support" },
    { id: "maintenance-and-support", title: "Maintenance and support", description: "Keep routine updates and fixes on a clear schedule.", deliverables: "Ongoing updates, health checks and support", option: "support" },
  ] },
];
