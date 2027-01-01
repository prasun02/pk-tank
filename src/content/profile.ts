export interface CareerTrack {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  remoteReadiness: string;
  highlightedSkills: string[];
  relevantExperienceAreas: string[];
  relatedProjectSlugs: string[];
}

export interface CredentialRecord {
  name: string;
  issuer: string;
  date?: string;
  verificationUrl?: string;
  badgeImagePath?: string;
  verified: boolean;
}

export interface CareerHistoryRecord {
  role: string;
  organization: string;
  period: string;
  location: string;
  deliveryType: "Remote" | "On-Site / Historical" | "Hybrid";
  highlights: string[];
}

export interface EducationRecord {
  degree: string;
  institution: string;
  period?: string;
  details?: string;
}

/**
 * Structured Professional Profile & Career Content Store.
 *
 * Content reflects the supplied professional CV and the PK-TANK project registry.
 * Additional verified assets (portraits, repository links and credential badges)
 * can be added without changing the page layout.
 */
export const PROFESSIONAL_PROFILE = {
  fullName: "Prasun Samadder",
  initials: "PS",
  headline: "IT Service Engineer | Remote Technical Support & AI Workflows",
  location: "Bangladesh — Available for International Remote Roles",
  portfolioUrl: "https://pk-tank.com/experience",
  // Drop your PDF into `public/documents/prasun-samadder-cv.pdf` and set this path to activate instant downloads.
  cvDocumentPath: "/documents/prasun-samadder-cv.pdf",
  // Drop your headshot into `public/assets/profile/` and set this path to replace the monogram avatar.
  photoPath: "",
  linkedinUrl: "https://www.linkedin.com/in/prasun-samadder/",
  githubUrl: "",
  summary:
    "IT Service Engineer at Excel Technologies with hands-on device and network troubleshooting, RMA coordination, customer communication and technical escalation experience. Founder of PK-TANK, directing AI-assisted support projects, websites and a reported operational ISP ERP implementation. Open to remote full-time and contract opportunities.",
  verifiedFocusAreas: [
    "AI-assisted Next.js, React, and TypeScript prototyping",
    "Supabase, relational workflow design and structured data exposure",
    "AI-assisted technical support and knowledge retrieval prototypes",
    "Remote IT, router, Wi-Fi, LAN, IP/DHCP/DNS, and SaaS troubleshooting",
    "Service / RMA, requisition, HR, and custom order workflow architecture",
    "Technical documentation, BOQ organization, and B2B project coordination",
  ],
  historicalVsRemoteNote:
    "PK-TANK clearly distinguishes remotely deliverable work (SaaS/application support, technical documentation, workflow automation, web development, AI support prototypes, and technical coordination) from historical on-site engineering, installation, and hardware maintenance background.",
  careerTracks: [
    {
      id: "technical-support-engineering",
      title: "Technical Support Engineering",
      shortTitle: "Technical Support",
      summary:
        "Systematic fault isolation across networks, SaaS platforms, endpoints, and technical products — paired with clear escalation discipline and reusable troubleshooting documentation.",
      remoteReadiness: "Open to international remote opportunities",
      highlightedSkills: [
        "Structured Root-Cause Troubleshooting",
        "Router, Wi-Fi, LAN, IP / DHCP / DNS Diagnostics",
        "Service / RMA & Warranty Workflows",
        "Customer Escalation Management",
        "Troubleshooting Knowledge Bases",
        "Technical Product Documentation",
      ],
      relevantExperienceAreas: [
        "Designed AI-assisted guided diagnostic flows for network and printer troubleshooting",
        "Mapped end-to-end RMA, TROUT, and service-part requisition workflows",
        "Hands-on diagnostic background across routers, interfaces, devices, and user environments",
      ],
      relatedProjectSlugs: [
        "ai-technical-support-platform",
        "network-device-troubleshooting",
        "csp-requisition-stock-workflow",
      ],
    },
    {
      id: "saas-application-support",
      title: "SaaS / Application Support",
      shortTitle: "SaaS Support",
      summary:
        "End-to-end onboarding, user access troubleshooting, bug reproduction, workflow configuration, and user-facing documentation for multi-role SaaS web platforms.",
      remoteReadiness: "Open to remote application support roles",
      highlightedSkills: [
        "SaaS Onboarding & Configuration",
        "Role-Based Access & Permission Troubleshooting",
        "Issue Reproduction & Structured Bug Reports",
        "SQL / Relational Data Verification",
        "Help Center & User Guide Authoring",
        "Customer Communication & Training",
      ],
      relevantExperienceAreas: [
        "Built and scoped multi-user web applications with role-based permissions and dashboards",
        "Documented user workflows, assumptions, and operational training guides",
        "Experienced translating technical issues into plain language for business users",
      ],
      relatedProjectSlugs: [
        "tmt-erp",
        "ai-technical-support-platform",
        "hr-management-platform",
        "tailoring-business-management-system",
      ],
    },
    {
      id: "it-operations-customer-support",
      title: "IT Operations & Customer Support",
      shortTitle: "IT Operations",
      summary:
        "Day-to-day remote IT support, incident documentation, vendor/device coordination, and practical operational reliability for distributed teams.",
      remoteReadiness: "Open to remote IT operations roles",
      highlightedSkills: [
        "Remote Endpoint & Software Troubleshooting",
        "Network & Connectivity Diagnostics",
        "Service Ticket Triage & Documentation",
        "Hardware & Product Deployment Coordination",
        "Vendor & Escalation Follow-Up",
        "Operational Checklists & Handover",
      ],
      relevantExperienceAreas: [
        "Past hands-on technical product deployment, inspection, and handover coordination",
        "Practical network, router, workstation, and printer troubleshooting background",
        "Structured incident documentation reducing repeat interruptions",
      ],
      relatedProjectSlugs: [
        "network-device-troubleshooting",
        "technical-product-deployment",
        "monitoring-sensor-exploration",
      ],
    },
    {
      id: "business-automation-ai",
      title: "Business Automation & AI",
      shortTitle: "Automation & AI",
      summary:
        "Turning manual spreadsheets, repetitive customer questions, and fragmented approvals into clean web workflows and guardrailed AI knowledge assistants.",
      remoteReadiness: "Open to workflow and automation projects",
      highlightedSkills: [
        "Process Mapping & Bottleneck Analysis",
        "Guardrailed AI Knowledge Retrieval",
        "Approval & Requisition Workflow Design",
        "Next.js / React / TypeScript Prototyping",
        "PostgreSQL / Supabase / SQLite Data Modeling",
        "Operational Analytics Dashboards",
      ],
      relevantExperienceAreas: [
        "Prototyped guardrailed AI Technical Support Platform with structured diagnostic steps",
        "Architected CSP Requisition & Stock Workflow with ageing and backlog analytics",
        "Demonstrated custom ERP/operations concepts for tailoring orders and HR attendance",
      ],
      relatedProjectSlugs: [
        "ai-technical-support-platform",
        "csp-requisition-stock-workflow",
        "tailoring-business-management-system",
      ],
    },
    {
      id: "technical-project-coordination",
      title: "Technical Project Coordination",
      shortTitle: "Project Coordination",
      summary:
        "Structured vendor comparison, BOQ/costing organization, scope clarity, progress tracking, and clean technical handover across multi-stakeholder projects.",
      remoteReadiness: "Open to technical coordination roles",
      highlightedSkills: [
        "Scope, Assumption & Deliverable Definition",
        "Technical Research & Vendor Comparison",
        "BOQ & Costing Organization",
        "Stakeholder & Proposal Coordination",
        "Progress Tracking & Risk Visibility",
        "Handover Documentation & QA Checklists",
      ],
      relevantExperienceAreas: [
        "Past B2B technical research, proposal preparation, and commercial coordination",
        "Deployment inspection, coordination, and handover documentation",
        "Clear scope-first engagement methodology practiced across PK-TANK",
      ],
      relatedProjectSlugs: [
        "business-research-proposals",
        "technical-product-deployment",
        "csp-requisition-stock-workflow",
      ],
    },
    {
      id: "website-development",
      title: "Website Development",
      shortTitle: "Web Development",
      summary:
        "Responsive, fast, SEO-ready corporate websites and web applications built with modern TypeScript, React/Next.js, accessible UI systems, and secure inquiry handling.",
      remoteReadiness: "Open to AI-assisted web development projects",
      highlightedSkills: [
        "Next.js (App Router), React & TypeScript",
        "Tailwind CSS & Responsive UI Architecture",
        "Technical SEO, Semantic HTML & Accessibility",
        "Validated Inquiry & Lead Management Systems",
        "Domain, DNS, SSL & Deployment Configuration",
        "Performance Optimization & Maintenance",
      ],
      relevantExperienceAreas: [
        "Architected and developed the PK-TANK corporate platform and interactive work showcases",
        "Built role-based web interfaces for operations dashboards, forms, and portals",
        "Applied technical SEO, security headers, and clean component architecture",
      ],
      relatedProjectSlugs: [
        "stlogybd",
        "think-tank",
        "moner-kotha",
        "pk-tank-business-website",
        "tailoring-business-management-system",
        "ai-technical-support-platform",
      ],
    },
  ] as CareerTrack[],
  // Employment and education are CV-listed; certificate issuer verification links have not been supplied.
  careerHistory: [
    { role: "CSP Service Engineer", organization: "Excel Technologies Ltd.", period: "Dec 2023 – Present", location: "Bangladesh", deliveryType: "Hybrid", highlights: ["Diagnose routers, networking products, printers, UPS, computers and related devices.", "Coordinate warranty/RMA cases, service records, customer updates and technical escalation.", "Support onsite service and installation-related coordination with internal teams."] },
    { role: "Assistant Engineer – Business Development & Project Support", organization: "Amitech Corporation", period: "2015 – 2021", location: "Bangladesh", deliveryType: "On-Site / Historical", highlights: ["Supported engineering project coordination, field activities and customer-facing technical reporting.", "Assisted business development and operational project support."] },
    { role: "Sales & Service Support", organization: "PRAN-RFL Group", period: "2014 – 2015", location: "Bangladesh", deliveryType: "On-Site / Historical", highlights: ["Supported sales and service administration, coordination and operational follow-up."] },
  ] as CareerHistoryRecord[],
  education: [
    { degree: "Bachelor of Engineering (B.E.), Electrical & Electronics Engineering", institution: "World University of Bangladesh", period: "2013" },
  ] as EducationRecord[],
  credentials: [
    { name: "AI Fundamentals: Foundations for Understanding AI", issuer: "IBM SkillsBuild", date: "2026", verified: false },
    { name: "HCSA-Maintenance", issuer: "Hikvision MEA", date: "2025 (expires 2028)", verified: false },
    { name: "OCNA Wireless", issuer: "TP-Link Systems Inc.", date: "2025 (expires 2028)", verified: false },
    { name: "Technical Training Program", issuer: "Pantum", date: "2024", verified: false },
  ] as CredentialRecord[],
} as const;
