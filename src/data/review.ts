import { privatePreview } from "@/lib/preview";
import { steps } from "./site";

// Reconciled product benefits and FAQs from PROJECT_PLAN, pending client approval.
export const productDrafts: Record<string, { description: string; benefits: string[]; faq: string[][] }> = privatePreview ? {
  "growth": {
    "description": "Bring structure to your marketing with tailored solutions for content planning, campaign coordination and reporting.",
    "benefits": [
      "Marketing Audits & Reporting: discuss how this capability fits your existing processes and priorities.",
      "Strategic Content Planning: discuss how this capability fits your existing processes and priorities.",
      "Campaign Review & Coordination: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Growth",
        "Bring structure to your marketing with tailored solutions for content planning, campaign coordination and reporting."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "vigil": {
    "description": "Stay informed about website availability with a monitoring solution tailored to your business and technical needs.",
    "benefits": [
      "Website Uptime Monitoring: discuss how this capability fits your existing processes and priorities.",
      "Incident Notifications: discuss how this capability fits your existing processes and priorities.",
      "Availability History: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Vigil",
        "Stay informed about website availability with a monitoring solution tailored to your business and technical needs."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "prism": {
    "description": "Understand your website's performance, technical foundations and improvement opportunities with a tailored assessment.",
    "benefits": [
      "Technical Website Assessment: discuss how this capability fits your existing processes and priorities.",
      "Performance & SEO Insights: discuss how this capability fits your existing processes and priorities.",
      "Prioritised Improvement Roadmap: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Prism",
        "Understand your website's performance, technical foundations and improvement opportunities with a tailored assessment."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "parley": {
    "description": "Simplify customer conversations, capture enquiries and connect customers with your team through tailored AI solutions.",
    "benefits": [
      "AI Website Assistant: discuss how this capability fits your existing processes and priorities.",
      "Lead Capture & Routing: discuss how this capability fits your existing processes and priorities.",
      "Intelligent Human Handoff: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Parley",
        "Simplify customer conversations, capture enquiries and connect customers with your team through tailored AI solutions."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "relay": {
    "description": "Explore connected workflows that help your team move information between business tools with less manual effort.",
    "benefits": [
      "Workflow Mapping: discuss how this capability fits your existing processes and priorities.",
      "Lead Routing & Reminders: discuss how this capability fits your existing processes and priorities.",
      "Exception Review: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Relay",
        "Explore connected workflows that help your team move information between business tools with less manual effort."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "salonos": {
    "description": "Explore salon management solutions for appointment planning, customer records and daily team coordination.",
    "benefits": [
      "Appointment & Calendar Planning: discuss how this capability fits your existing processes and priorities.",
      "Customer Records: discuss how this capability fits your existing processes and priorities.",
      "Appointment Reminders: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is SalonOS",
        "Explore salon management solutions for appointment planning, customer records and daily team coordination."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "garageos": {
    "description": "Explore workshop management solutions for service jobs, vehicle records and scheduling.",
    "benefits": [
      "Job Card Tracking: discuss how this capability fits your existing processes and priorities.",
      "Vehicle Service History: discuss how this capability fits your existing processes and priorities.",
      "Workshop Scheduling: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is GarageOS",
        "Explore workshop management solutions for service jobs, vehicle records and scheduling."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "cleanos": {
    "description": "Explore cleaning service management solutions for job schedules, team assignments and service records.",
    "benefits": [
      "Job Scheduling: discuss how this capability fits your existing processes and priorities.",
      "Team Assignment: discuss how this capability fits your existing processes and priorities.",
      "Service History: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is CleanOS",
        "Explore cleaning service management solutions for job schedules, team assignments and service records."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "restaurantos": {
    "description": "Explore digital menus, reservation enquiries and order coordination tailored to your restaurant.",
    "benefits": [
      "Digital Menu: discuss how this capability fits your existing processes and priorities.",
      "Reservation Enquiries: discuss how this capability fits your existing processes and priorities.",
      "Order Coordination: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is RestaurantOS",
        "Explore digital menus, reservation enquiries and order coordination tailored to your restaurant."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "rampart": {
    "description": "Explore a structured security assessment to understand risks and prioritise improvements within an agreed scope.",
    "benefits": [
      "Assessment Planning: discuss how this capability fits your existing processes and priorities.",
      "Findings Report: discuss how this capability fits your existing processes and priorities.",
      "Remediation Priorities: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Rampart",
        "Explore a structured security assessment to understand risks and prioritise improvements within an agreed scope."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "gauntlet": {
    "description": "Explore authorised security testing with clear scope, stakeholder coordination and findings review.",
    "benefits": [
      "Engagement Scoping: discuss how this capability fits your existing processes and priorities.",
      "Stakeholder Coordination: discuss how this capability fits your existing processes and priorities.",
      "Findings Review: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Gauntlet",
        "Explore authorised security testing with clear scope, stakeholder coordination and findings review."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "probe": {
    "description": "Plan recurring vulnerability assessments and follow-up reviews for your authorised digital systems.",
    "benefits": [
      "Assessment Scheduling: discuss how this capability fits your existing processes and priorities.",
      "Issue Reporting: discuss how this capability fits your existing processes and priorities.",
      "Remediation Review: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Probe",
        "Plan recurring vulnerability assessments and follow-up reviews for your authorised digital systems."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "perimeter": {
    "description": "Explore reviews of publicly accessible business systems and changes that may require attention.",
    "benefits": [
      "Asset Inventory: discuss how this capability fits your existing processes and priorities.",
      "Change Visibility: discuss how this capability fits your existing processes and priorities.",
      "Review Notifications: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Perimeter",
        "Explore reviews of publicly accessible business systems and changes that may require attention."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "verity": {
    "description": "Explore a structured review of existing security safeguards and practical improvement priorities.",
    "benefits": [
      "Controls Review: discuss how this capability fits your existing processes and priorities.",
      "Gap Summary: discuss how this capability fits your existing processes and priorities.",
      "Improvement Roadmap: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Verity",
        "Explore a structured review of existing security safeguards and practical improvement priorities."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  },
  "herald": {
    "description": "Explore relevant security advisories and review planning for the technology your business uses.",
    "benefits": [
      "Technology Inventory: discuss how this capability fits your existing processes and priorities.",
      "Relevant Security Notices: discuss how this capability fits your existing processes and priorities.",
      "Review & Escalation: discuss how this capability fits your existing processes and priorities."
    ],
    "faq": [
      [
        "What is Herald",
        "Explore relevant security advisories and review planning for the technology your business uses."
      ],
      [
        "How much does it cost",
        "Pricing depends on the agreed scope, integrations and support."
      ],
      [
        "Can it work with my existing systems",
        "We assess compatibility before agreeing implementation."
      ],
      [
        "What happens after consultation",
        "We confirm requirements, deliverables and a customised quotation."
      ]
    ]
  }
} : {};

export const tiers = {
  "Starter": [
    "Essential content planning",
    "Publishing coordination",
    "Marketing performance summary"
  ],
  "Growth": [
    "Expanded channel planning",
    "Campaign coordination",
    "Regular performance reviews"
  ],
  "Scale": [
    "Multi-channel marketing planning",
    "Campaign review and optimisation",
    "Detailed performance reporting"
  ]
};

export const processSteps = privatePreview ? [
  {
    "title": "Understand & discover",
    "text": "We understand your business goals, target audience, challenges and opportunities."
  },
  {
    "title": "Strategise & plan",
    "text": "We develop a customised strategy aligned with your objectives, priorities and budget."
  },
  {
    "title": "Execute & implement",
    "text": "We bring your strategy to life through marketing, development and automation."
  },
  {
    "title": "Review & improve",
    "text": "We review progress and refine our approach as your business requirements evolve."
  }
] : steps;
