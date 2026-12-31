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

export const steps = [
  { title: "Audit & plan", text: "Understand the business, its customers and where the current systems slow people down." },
  { title: "Design & build", text: "Shape the user journey, then build and test the pieces your team needs." },
  { title: "Automate", text: "Connect the tools you use and make routine work easier to manage." },
  { title: "Grow & support", text: "Measure the results and keep improving after launch." },
];

export const serviceOptions = [
  { value: "growth", label: "Digital marketing & SEO" },
  { value: "support", label: "Hosting & support" },
  { value: "website", label: "Website and design" }, { value: "app", label: "Web or mobile app" },
  { value: "commerce", label: "E-commerce" }, { value: "automation", label: "AI and automation" },
  { value: "other", label: "Something else" },
];

export const industryOptions = [
  { value: "real-estate", label: "Real estate", text: "Collect listing questions, qualify enquiries and coordinate viewings.", tasks: ["Lead intake", "Viewing scheduling", "Team handoff"] },
  { value: "healthcare", label: "Healthcare", text: "Route routine questions and help staff manage appointment requests.", tasks: ["Appointment requests", "Reminders", "Front desk routing"] },
  { value: "retail", label: "E-commerce", text: "Answer common order questions and flag exceptions for your team.", tasks: ["Order updates", "Returns intake", "Customer support"] },
  { value: "hospitality", label: "Hospitality", text: "Handle common guest requests with a clear path to staff escalation.", tasks: ["Guest FAQs", "Reservation requests", "Service handoff"] },
  { value: "logistics", label: "Logistics", text: "Bring delivery updates and routine document processing into one workflow.", tasks: ["Status updates", "Document intake", "Dispatch alerts"] },
  { value: "professional", label: "Professional services", text: "Collect client requirements before your team schedules an intro call.", tasks: ["Client intake", "Document collection", "Follow-up reminders"] },
];
