export const brand = "Digitalpreneurship";

export const navigation = [
  { title: "Services", href: "/services/" },
  { title: "Our Story", href: "/our-story/" },
  { title: "Our Work", href: "/projects/" },
  { title: "Products", href: "/products/" },
  { title: "Contact", href: "/contact/" },
];

export const regions = {
  indirapuram: {
    label: "Indirapuram",
    title: "Digital marketing agency in Indirapuram",
    intro: "Bring your website, customer portal or operations workflow into one clear project. We can help map what to build and how to launch it.",
    focus: ["Customer-facing websites and stores", "Internal tools and client portals", "Automation for lead handling and operations"],
  },
  ghaziabad: {
    label: "Ghaziabad & Vaishali",
    title: "Digital marketing in Ghaziabad & Vaishali",
    intro: "Plan and build practical digital tools for service businesses and teams. Start with the journey, information or task that needs the most attention.",
    focus: ["Service websites and enquiry journeys", "Dashboards and workflow applications", "Integrations and ongoing support"],
  },
  delhi: {
    label: "Delhi",
    title: "Digital marketing agency in Delhi",
    intro: "Serving growing businesses across Delhi, including Greater Kailash and Hauz Khas, with websites, SEO, paid campaigns and workflow automation.",
    focus: ["Website structure and responsive design", "Content editing and search foundations", "Enquiry, commerce and analytics integrations"],
  },
  "india-worldwide": {
    label: "India & Worldwide",
    title: "Web, app & digital services worldwide",
    intro: "Remote-ready digital delivery for small businesses across India and worldwide—clear scopes, upfront quotes and on-time milestones.",
    focus: ["User flows and interactive prototypes", "Customer portals and mobile experiences", "Back-office tools and integrations"],
  },
} as const;

export const serviceGroups = [
  { id: "plan", title: "Plan", intro: "Define what to build, what it costs and where to start.", items: [
    ["Digital audits", "Find friction in your site, marketing or day-to-day workflows.", "Audit findings and priority list"],
    ["Strategy and roadmaps", "Set a practical scope for the next launch or improvement.", "Scope, milestones and estimates"],
    ["Technical consulting", "Choose platforms and technical options around the work you need to do.", "Platform review and architecture"],
  ] },
  { id: "build", title: "Design and build", intro: "Build fast, reliable websites, stores and apps on schedule.", items: [
    ["Brand identity", "Give customers a clear, recognizable impression across digital and print.", "Logo, color, type and guidelines"],
    ["UI and UX design", "Test the user journey before investing in the full build.", "User flows, wireframes and prototypes"],
    ["Website development", "Build a fast, mobile-ready website your team can easily update.", "Business sites, content editing and enquiry flows"],
    ["Landing pages", "Give campaigns and launches a focused destination.", "Campaign pages, tracking and variants"],
    ["E-commerce", "Online stores built for smooth checkout and simple order handling.", "Catalogs, checkout and inventory"],
    ["Web apps", "Give customers and staff browser-based tools designed around their work.", "Client portals, booking tools and dashboards"],
    ["Mobile apps", "Plan a useful mobile experience for customers or staff.", "Mobile prototypes, releases and support"],
    ["Integrations", "Connect platforms so transactions and information move reliably.", "API, payment and platform integrations"],
    ["Content systems", "Make it straightforward for your team to update the site.", "Editing workflows, templates and training"],
  ] },
  { id: "automate", title: "Automate", intro: "Cut repetitive admin and track every automated step clearly.", items: [
    ["AI assistants", "Design assistant workflows for common questions, intake and handoff.", "Chat and support workflows"],
    ["Chatbots", "Handle frequent questions on approved customer channels.", "FAQs, lead capture and human handoff"],
    ["Workflow integration", "Move information between tools and trigger routine tasks.", "Spreadsheets, notifications and record updates"],
    ["CRM automation", "Make lead ownership and follow-up easier to track.", "Pipelines, assignments and reminders"],
    ["Document processing", "Collect structured information from routine documents for review.", "Intake, extraction and review"],
  ] },
  { id: "grow", title: "Grow", intro: "Bring in qualified leads and report clearly on what works.", items: [
    ["Search visibility", "Improve site structure and give service pages a clear job.", "Technical SEO and content structure"],
    ["Local discovery", "Rank in Indirapuram, Delhi-NCR and your local service areas.", "Local pages and business listings"],
    ["AI search visibility", "Publish consistent facts and useful answers about your business.", "Structured data and content review"],
    ["Paid campaigns", "Connect ads to relevant landing pages and measurable goals.", "Campaign planning and tracking"],
    ["Social media planning", "Set a sustainable publishing rhythm for the channels you use.", "Planning, publishing and review"],
    ["Content and copy", "Explain what your business offers in clear, useful language.", "Website and product copy"],
    ["Email marketing", "Build a plan for updates and relevant follow-up messages.", "Campaigns, segments and sequences"],
    ["Analytics", "Measure the journeys that matter to your business.", "Events, reporting and conversion review"],
  ] },
  { id: "support", title: "Host, protect and support", intro: "Keep your website and apps fast, secure and updated after launch.", items: [
    ["Hosting, domains and email", "Keep the services behind your site organized and manageable.", "Hosting, DNS and email setup"],
    ["Website security review", "Review safeguards and identify maintenance priorities.", "Configuration review and backups"],
    ["Cloud and deployment", "Make app delivery and operational ownership predictable.", "Build, deployment and monitoring"],
    ["Performance and accessibility", "Improve responsiveness and usability across devices.", "Performance review and accessibility checks"],
    ["Redesigns and migrations", "Plan a move while preserving needed content and URLs.", "Migration planning, redirects and content transfer"],
    ["Maintenance and support", "Keep routine updates and fixes on a clear schedule.", "Ongoing updates, health checks and support"],
  ] },
] as const;

export const steps = [
  { title: "Audit & plan", text: "Understand the business, its customers and where the current systems slow people down." },
  { title: "Design & build", text: "Shape the user journey, then build and test the pieces your team needs." },
  { title: "Automate", text: "Connect the tools you use and make routine work easier to manage." },
  { title: "Grow & support", text: "Measure the results and keep improving after launch." },
];

export const serviceOptions = [
  { value: "website", label: "Website and design" }, { value: "app", label: "Web or mobile app" },
  { value: "commerce", label: "E-commerce" }, { value: "automation", label: "AI and automation" },
  { value: "growth", label: "SEO, growth or support" }, { value: "other", label: "Something else" },
];

export const industryOptions = [
  { value: "real-estate", label: "Real estate", text: "Collect listing questions, qualify enquiries and coordinate viewings.", tasks: ["Lead intake", "Viewing scheduling", "Team handoff"] },
  { value: "healthcare", label: "Healthcare", text: "Route routine questions and help staff manage appointment requests.", tasks: ["Appointment requests", "Reminders", "Front desk routing"] },
  { value: "retail", label: "E-commerce", text: "Answer common order questions and flag exceptions for your team.", tasks: ["Order updates", "Returns intake", "Customer support"] },
  { value: "hospitality", label: "Hospitality", text: "Handle common guest requests with a clear path to staff escalation.", tasks: ["Guest FAQs", "Reservation requests", "Service handoff"] },
  { value: "logistics", label: "Logistics", text: "Bring delivery updates and routine document processing into one workflow.", tasks: ["Status updates", "Document intake", "Dispatch alerts"] },
  { value: "professional", label: "Professional services", text: "Collect client requirements before your team schedules an intro call.", tasks: ["Client intake", "Document collection", "Follow-up reminders"] },
];
