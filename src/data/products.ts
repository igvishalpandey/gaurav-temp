export const productCategories = ["Software", "Industry systems", "Security"] as const;

type Product = {
  slug: string;
  name: string;
  category: typeof productCategories[number];
  description: string;
  features: string[];
};

export const products: Product[] = [
  { slug: "growth", name: "Growth", category: "Software", description: "Plan content, approve campaigns and review results in one place.", features: ["Channel audit and reporting", "Monthly content calendar", "Campaign review and approval"] },
  { slug: "vigil", name: "Vigil", category: "Software", description: "See when a business website is unavailable and keep the right people informed.", features: ["Uptime checks", "Incident notifications", "Availability history"] },
  { slug: "prism", name: "Prism", category: "Software", description: "Review site quality, search foundations and performance in one report.", features: ["Technical site review", "Performance findings", "Prioritized improvement list"] },
  { slug: "parley", name: "Parley", category: "Software", description: "Answer routine customer messages and hand conversations over to your team.", features: ["Website conversation assistant", "Lead capture and routing", "Human handoff"] },
  { slug: "relay", name: "Relay", category: "Software", description: "Connect business tools so information moves where it is needed.", features: ["Workflow mapping", "Lead routing and reminders", "Event and exception visibility"] },
  { slug: "salonos", name: "SalonOS", category: "Industry systems", description: "Bring salon appointments, staff calendars and customer history together.", features: ["Booking and calendar", "Customer records", "Appointment reminders"] },
  { slug: "garageos", name: "GarageOS", category: "Industry systems", description: "Organize workshop jobs and vehicle service records.", features: ["Job card tracking", "Vehicle history", "Workshop scheduling"] },
  { slug: "cleanos", name: "CleanOS", category: "Industry systems", description: "Coordinate service bookings, teams and daily schedules.", features: ["Job schedules", "Team assignment", "Service history"] },
  { slug: "restaurantos", name: "RestaurantOS", category: "Industry systems", description: "Give guests an easier way to browse menus and request reservations.", features: ["Digital menu", "Reservation intake", "Order coordination"] },
  { slug: "rampart", name: "Rampart", category: "Security", description: "Understand the scope and output of a managed security assessment.", features: ["Assessment planning", "Findings report", "Remediation priorities"] },
  { slug: "gauntlet", name: "Gauntlet", category: "Security", description: "Discuss scoped testing and the reporting your team needs.", features: ["Engagement scoping", "Stakeholder coordination", "Findings review"] },
  { slug: "probe", name: "Probe", category: "Security", description: "Plan recurring vulnerability review and follow-up for your organization.", features: ["Assessment schedule", "Issue reporting", "Remediation review"] },
  { slug: "perimeter", name: "Perimeter", category: "Security", description: "Keep track of changes in the systems your organization exposes publicly.", features: ["Asset inventory", "Change visibility", "Review notifications"] },
  { slug: "verity", name: "Verity", category: "Security", description: "Review safeguards and prioritize improvements with a managed audit.", features: ["Controls review", "Gap summary", "Improvement roadmap"] },
  { slug: "herald", name: "Herald", category: "Security", description: "Organize advisories relevant to the technology your team uses.", features: ["Technology inventory", "Curated notices", "Review and escalation"] },
];

export const tiers = {
  Starter: ["Core channel calendar", "Scheduled publishing", "Monthly summary"],
  Growth: ["Broader channel calendar", "Campaign coordination", "Fortnightly reporting"],
  Scale: ["Multi-channel publishing", "Campaign and response review", "Weekly reporting"],
};
