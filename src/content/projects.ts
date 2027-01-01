export type ProjectCategory =
  | "AI & Support Systems"
  | "ERP & Business Software"
  | "Websites & Digital Platforms"
  | "IT & Engineering Operations"
  | "Creative & Media Technology";

export type ProjectStatus =
  | "Operational (owner reported)"
  | "Live"
  | "Prototype"
  | "Demonstration"
  | "Private Preview"
  | "Previously Deployed"
  | "Availability Unverified";

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
  alt: string;
  sourceUrl: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  serviceCategory: string;
  serviceSlug: string;
  status: ProjectStatus;
  featured: boolean;
  heroShowcase: boolean;
  verifiedSource: string;
  evidenceNote?: string;
  summary: string;
  overview: string;
  businessProblem: string;
  roleAndResponsibilities: string;
  solutionApproach: string;
  systemWorkflow: string[];
  technologies: string[];
  features: string[];
  screenshots: ProjectScreenshot[];
  challengesAndLessons: string[];
  qualitativeOutcome: string;
  potentialCustomOutcomes: string[];
  // Optional verified links & video — leave empty string / undefined until verified
  demoVideoUrl?: string;
  liveUrl?: string;
  repositoryUrl?: string;
  relatedSlugs: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "AI & Support Systems",
  "ERP & Business Software",
  "Websites & Digital Platforms",
  "IT & Engineering Operations",
  "Creative & Media Technology",
];

/**
 * Structured Project & Case-Study Registry.
 * Existing public project references and new owner-supplied screenshot evidence are distinguished.
 * Additional verified entries (e.g., from https://prasun.pk-tank.com once publicly exported)
 * can be appended directly to this array with local screenshots under /assets/projects/<slug>/.
 */
export const PROJECTS: ProjectEntry[] = [
{
  "slug": "tmt-erp",
  "title": "TMT-ERP — ISP Operations & Bandwidth Allocation",
  "shortTitle": "ISP ERP",
  "category": "ERP & Business Software",
  "serviceCategory": "Business Workflow & Automation",
  "serviceSlug": "business-workflow-automation",
  "status": "Operational (owner reported)",
  "featured": true,
  "heroShowcase": true,
  "verifiedSource": "",
  "evidenceNote": "Operational status reported by the project owner. Public evidence is a set of supplied interface captures; no independent production or security audit.",
  "summary": "An operational ERP for The Matrix Technology, reported by its builder, with bandwidth allocation integrated alongside commercial, finance, inventory, HR and approval workflows.",
  "overview": "Designed around the requirements of an ISP business. The distinctive integration is a dedicated Bandwidth module for allocation of purchased capacity alongside business operations. Prasun reports that the system is fully operational; public screenshots include a local-edition interface and authentication screens, not access to the live production environment.",
  "businessProblem": "ISPs need to connect bandwidth capacity planning and allocation with purchases, customer billing, collections, branch operations and management reporting instead of maintaining isolated spreadsheets.",
  "roleAndResponsibilities": "Led business requirements, ISP workflow and accounting-rule design, interface review, implementation and workflow validation.",
  "solutionApproach": "Bring bandwidth purchase and allocation into the same business-system scope as sales, invoicing, collections and operational records. The workflow below explains the domain model conceptually, not a measured live network or verified automatic integration.",
  "systemWorkflow": [
    "Record purchased bandwidth and link capacity",
    "Define bandwidth packages and allocate capacity to destinations or customers",
    "Review available versus allocated capacity",
    "Coordinate commercial billing, inventory, approvals and reports"
  ],
  "technologies": [
    "ISP bandwidth allocation",
    "ERP workflow design",
    "Business systems implementation and validation",
    "Business and accounting rules"
  ],
  "features": [
    "Dedicated bandwidth packages, purchases and allocation module",
    "Sales, invoicing, billing and collection workflows",
    "Accounts, inventory, purchase and expense modules",
    "Contacts, HR, approvals and operational reports",
    "Sign-in and second-step verification screens"
  ],
  "screenshots": [
    {
      "src": "/assets/pk-tank/projects/tmt-erp/operations-home.webp",
      "title": "ERP operations overview",
      "caption": "Module launcher for Accounts, Sales, Invoicing, Inventory, Purchase, Expenses, HR, Bandwidth, Approvals and Reports.",
      "alt": "ERP operations overview — Module launcher for Accounts, Sales, Invoicing, Inventory, Purchase, Expenses, HR, Bandwidth, Approvals and Reports.",
      "sourceUrl": "/assets/pk-tank/projects/tmt-erp/operations-home.webp"
    },
    {
      "src": "/assets/pk-tank/projects/tmt-erp/sign-in.webp",
      "title": "ERP sign-in",
      "caption": "The Matrix Technology sign-in screen; no credentials displayed.",
      "alt": "ERP sign-in — The Matrix Technology sign-in screen; no credentials displayed.",
      "sourceUrl": "/assets/pk-tank/projects/tmt-erp/sign-in.webp"
    },
    {
      "src": "/assets/pk-tank/projects/tmt-erp/verification.webp",
      "title": "Second-step verification screen",
      "caption": "Verification-code interface. This screenshot does not establish the effectiveness of the security implementation.",
      "alt": "Second-step verification screen — Verification-code interface. This screenshot does not establish the effectiveness of the security implementation.",
      "sourceUrl": "/assets/pk-tank/projects/tmt-erp/verification.webp"
    }
  ],
  "challengesAndLessons": [
    "Model capacity separately from usage and keep allocation relationships explicit.",
    "Align the commercial workflow with operational records while preserving permissions and privacy."
  ],
  "qualitativeOutcome": "Owner reports full operational use. Supplied screens demonstrate module structure; no client metrics, live financial records, independent security test or actual bandwidth allocation screen was supplied.",
  "potentialCustomOutcomes": [
    "See purchased and allocated bandwidth in one operational view.",
    "Reduce duplicate administrative records and make commercial workflows easier to follow.",
    "Plan custom ISP integrations based on your actual capacity and billing arrangements."
  ],
  "relatedSlugs": [
    "csp-requisition-stock-workflow",
    "hr-management-platform",
    "network-device-troubleshooting"
  ]
},
{
  "slug": "stlogybd",
  "title": "STLOGYBD — System Technology Corporate Website",
  "shortTitle": "STLOGYBD",
  "category": "Websites & Digital Platforms",
  "serviceCategory": "Corporate Website Development",
  "serviceSlug": "corporate-website-development",
  "status": "Availability Unverified",
  "featured": true,
  "heroShowcase": true,
  "verifiedSource": "",
  "evidenceNote": "Screenshots supplied by Prasun Samadder; project scope and status are based on his account and available interface evidence.",
  "summary": "A corporate website presenting technology, connectivity, global IT services and apparel sourcing with structured B2B navigation and inquiry paths.",
  "overview": "The supplied screenshot captures System Technology’s corporate homepage, its service navigation and a clear contact action. The project is presented as a web design and implementation example.",
  "businessProblem": "B2B visitors need to understand a company’s service areas quickly and find the right contact route.",
  "roleAndResponsibilities": "Website layout, information architecture, brand presentation and AI-assisted development iteration.",
  "solutionApproach": "Structure the homepage around the company’s services, segment navigation, case studies, company information and clearly visible inquiry actions.",
  "systemWorkflow": [
    "Understand the business offering",
    "Explore IT services or sourcing",
    "Inspect case studies and company information",
    "Start a business inquiry"
  ],
  "technologies": [
    "Corporate web design",
    "B2B information architecture",
    "Responsive UI direction"
  ],
  "features": [
    "Distinctive corporate visual identity",
    "Technology and sourcing service navigation",
    "Clear business inquiry CTA",
    "Structured company and case-study sections"
  ],
  "screenshots": [
    {
      "src": "/assets/pk-tank/projects/stlogybd/corporate-home.webp",
      "title": "System Technology homepage",
      "caption": "Corporate presentation of IT services, connectivity and apparel sourcing. The image depicts the website, not independently verified business metrics.",
      "alt": "System Technology homepage — Corporate presentation of IT services, connectivity and apparel sourcing. The image depicts the website, not independently verified business metrics.",
      "sourceUrl": "/assets/pk-tank/projects/stlogybd/corporate-home.webp"
    }
  ],
  "challengesAndLessons": [
    "Make diverse services understandable without overwhelming the homepage.",
    "Keep company claims separate from design evidence and conversion metrics."
  ],
  "qualitativeOutcome": "The screenshot is owner-supplied. The current hosting and inquiry-delivery behavior have not been independently verified.",
  "potentialCustomOutcomes": [
    "Present complex B2B offerings in a clear, branded website.",
    "Improve the path from service discovery to a business inquiry."
  ],
  "relatedSlugs": [
    "pk-tank-business-website",
    "think-tank",
    "moner-kotha"
  ]
},
{
  "slug": "think-tank",
  "title": "Think Tank — Global Ideas & Publishing Forum",
  "shortTitle": "Think Tank",
  "category": "Websites & Digital Platforms",
  "serviceCategory": "Corporate Website Development",
  "serviceSlug": "corporate-website-development",
  "status": "Private Preview",
  "featured": true,
  "heroShowcase": false,
  "verifiedSource": "",
  "evidenceNote": "Screenshots supplied by Prasun Samadder; project scope and status are based on his account and available interface evidence.",
  "summary": "An editorial web platform for sharing ideas, research questions and public perspectives, with a structured reader and contributor journey.",
  "overview": "Designed as a global forum for ideas. The supplied homepage shows editorial typography, featured perspectives, topic navigation, and a write-a-thought entry point.",
  "businessProblem": "People need a thoughtful space to share arguments and practical ideas with clear context and a readable presentation.",
  "roleAndResponsibilities": "Product concept, editorial UX direction and AI-assisted web development.",
  "solutionApproach": "Create a publication-first interface with clear reading and submission paths, featured content and moderation expectations.",
  "systemWorkflow": [
    "Discover featured perspectives",
    "Browse topics and read ideas",
    "Open the contribution flow",
    "Review content before public display"
  ],
  "technologies": [
    "Publication UX",
    "Content architecture",
    "Responsive web design"
  ],
  "features": [
    "Editorial home and featured perspectives",
    "Topic navigation and reading journey",
    "Write-a-thought call to action",
    "Visible moderation and editorial-context guidance"
  ],
  "screenshots": [
    {
      "src": "/assets/pk-tank/projects/think-tank/editorial-home.webp",
      "title": "Global ideas forum",
      "caption": "Editorial homepage with featured perspectives, explore ideas and write-a-thought actions.",
      "alt": "Global ideas forum — Editorial homepage with featured perspectives, explore ideas and write-a-thought actions.",
      "sourceUrl": "/assets/pk-tank/projects/think-tank/editorial-home.webp"
    }
  ],
  "challengesAndLessons": [
    "Separate editorial design from verified news reporting.",
    "Make submission and review expectations clear."
  ],
  "qualitativeOutcome": "Homepage evidence is supplied; hosting audience is restricted in the connected Site. Submission and moderation behavior were not tested here.",
  "potentialCustomOutcomes": [
    "Create a readable brand publication or community portal.",
    "Design a structured, review-aware publishing journey."
  ],
  "relatedSlugs": [
    "moner-kotha",
    "stlogybd",
    "pk-tank-business-website"
  ]
},
{
  "slug": "moner-kotha",
  "title": "Moner Kotha — Bengali Multimedia Storytelling",
  "shortTitle": "Moner Kotha",
  "category": "Websites & Digital Platforms",
  "serviceCategory": "Corporate Website Development",
  "serviceSlug": "corporate-website-development",
  "status": "Live",
  "featured": true,
  "heroShowcase": false,
  "verifiedSource": "",
  "evidenceNote": "Screenshots supplied by Prasun Samadder; project scope and status are based on his account and available interface evidence.",
  "summary": "A Bangla-first storytelling platform designed for thoughts, experiences and creative expression through writing, voice or video.",
  "overview": "The supplied homepage shows a distinctive green-and-cream editorial identity, Bengali typography and clear contribution modes. The connected Site is publicly published at monerkatha.com.",
  "businessProblem": "People may prefer to express a thought by writing, speaking, or showing a video, with a simple and culturally familiar interface.",
  "roleAndResponsibilities": "Product direction, Bangla-first UX and AI-assisted website development.",
  "solutionApproach": "Use a prominent expression CTA, clear media choices, browsing categories and accessible typography to make participation intuitive.",
  "systemWorkflow": [
    "Choose to write, speak or show",
    "Open the contribution experience",
    "Explore categories and related content",
    "Read or listen to shared expressions"
  ],
  "technologies": [
    "Bangla-first UX",
    "Content platform",
    "Responsive web experience"
  ],
  "features": [
    "Distinctive Bengali editorial identity",
    "Writing, voice and video contribution entry points shown in UI",
    "Content categories and reader navigation",
    "Language-switch and publishing controls shown in homepage"
  ],
  "screenshots": [
    {
      "src": "/assets/pk-tank/projects/moner-kotha/bangla-home.webp",
      "title": "Bangla-first storytelling experience",
      "caption": "Homepage presenting writing, voice and video contribution paths in a warm Bengali editorial design.",
      "alt": "Bangla-first storytelling experience — Homepage presenting writing, voice and video contribution paths in a warm Bengali editorial design.",
      "sourceUrl": "/assets/pk-tank/projects/moner-kotha/bangla-home.webp"
    }
  ],
  "challengesAndLessons": [
    "Design language and contribution choices around the audience.",
    "Treat moderation and media handling as separate verification work."
  ],
  "qualitativeOutcome": "Public Site publication is confirmed in the linked account; the screenshot demonstrates its interface. Media upload, moderation and submission functionality were not independently tested in this update.",
  "potentialCustomOutcomes": [
    "Build a multilingual community or editorial website.",
    "Design a clear multimodal contribution journey."
  ],
  "relatedSlugs": [
    "think-tank",
    "stlogybd",
    "pk-tank-business-website"
  ],
  "liveUrl": "https://monerkatha.com"
},
  {
    slug: "ai-technical-support-platform",
    title: "AI Technical Support Platform",
    shortTitle: "AI Technical Support",
    category: "AI & Support Systems",
    serviceCategory: "Technical Support Systems",
    serviceSlug: "technical-support-systems",
    status: "Prototype",
    featured: true,
    heroShowcase: true,
    verifiedSource: "https://pk-tank.com/work/ai-technical-support-platform",
    summary:
      "A guardrailed support prototype combining structured troubleshooting knowledge with guided AI-assisted diagnostic flows and human escalation.",
    overview:
      "This prototype explores a controlled technical support experience where AI assists with knowledge retrieval and structured diagnostic checks rather than replacing responsible engineering judgment.",
    businessProblem:
      "Support teams repeatedly answer the same setup, connectivity, and device questions while critical troubleshooting context stays scattered across documents and individual staff experience.",
    roleAndResponsibilities:
      "Support-flow design, knowledge organization, prompt behavior guardrails, web interface prototyping, and safe human escalation path architecture.",
    solutionApproach:
      "Built a guided support desk where users select a product category or describe an issue in natural language, receive structured likely causes and safe initial checks, answer targeted diagnostic follow-ups, and escalate to human technicians when needed.",
    systemWorkflow: [
      "User selects a product category or enters a technical symptom in natural language",
      "System identifies the support topic and retrieves relevant troubleshooting knowledge",
      "Interface presents likely causes, safe initial checks, and targeted diagnostic questions",
      "Support history is captured and uncertain or hardware-critical cases route cleanly to human escalation",
    ],
    technologies: [
      "AI-Assisted Retrieval",
      "Structured Support Knowledge",
      "Next.js / Web Application Prototype",
      "Guardrailed Response Flow",
    ],
    features: [
      "Multilingual natural-language and category-based issue intake",
      "Structured network troubleshooting (slow internet, router, Wi-Fi checks)",
      "Product-specific diagnostic guidance (e.g., printers and peripherals)",
      "Safety-aware troubleshooting steps with guardrails",
      "Explicit human escalation path and support history interface",
    ],
    screenshots: [
      {
        src: "/assets/pk-tank/projects/ai-technical-support-platform/ai-support-home.png",
        title: "AI-Assisted Support Interface",
        caption:
          "A multilingual support interface allowing users to select a product category or describe a technical problem in natural language.",
        alt: "AI Technical Support Platform main interface showing product categories and natural language support intake",
        sourceUrl:
          "https://pk-tank.com/work/ai-technical-support-platform/ai-support-home.png",
      },
      {
        src: "/assets/pk-tank/projects/ai-technical-support-platform/ai-support-slow-internet.png",
        title: "Structured Network Troubleshooting",
        caption:
          "The system identifies the support topic, presents likely causes, suggests safe initial checks, and asks targeted diagnostic questions.",
        alt: "Structured network troubleshooting flow diagnosing slow internet connectivity",
        sourceUrl:
          "https://pk-tank.com/work/ai-technical-support-platform/ai-support-slow-internet.png",
      },
      {
        src: "/assets/pk-tank/projects/ai-technical-support-platform/ai-support-printer.png",
        title: "Product-Specific Diagnostic Guidance",
        caption:
          "The same structured support workflow guides users through other technical product categories such as printers with safety-aware checks.",
        alt: "Printer diagnostic troubleshooting interface inside the AI Technical Support Platform",
        sourceUrl:
          "https://pk-tank.com/work/ai-technical-support-platform/ai-support-printer.png",
      },
    ],
    challengesAndLessons: [
      "Unconstrained AI replies risk inventing unsafe hardware or network steps; grounding responses in structured troubleshooting knowledge keeps advice safe and consistent.",
      "Clear diagnostic follow-up questions matter more than long walls of text when helping non-technical users isolate root causes.",
      "Keeping a visible escalation route preserves customer trust for warranty, physical hardware, or ambiguous failures.",
    ],
    qualitativeOutcome:
      "Demonstrates how repeat technical support can become faster and more consistent while keeping uncertain or sensitive issues visible for human follow-up. (Qualitative design benefit; not a published commercial metric.)",
    potentialCustomOutcomes: [
      "Reduce repetitive Tier-1 back-and-forth by guiding customers through safe baseline checks first",
      "Give support teams one structured, searchable troubleshooting flow instead of informal chat answers",
      "Capture cleaner diagnostic context before a human engineer picks up an escalated ticket",
    ],
    relatedSlugs: [
      "csp-requisition-stock-workflow",
      "network-device-troubleshooting",
    ],
  },
  {
    slug: "csp-requisition-stock-workflow",
    title: "CSP Requisition & Stock Workflow",
    shortTitle: "CSP Requisition",
    category: "ERP & Business Software",
    serviceCategory: "Business Workflow & Automation",
    serviceSlug: "business-workflow-automation",
    status: "Prototype",
    featured: true,
    heroShowcase: true,
    verifiedSource: "https://pk-tank.com/work/csp-requisition-stock-workflow",
    summary:
      "An operational workflow prototype moving internal requisitions, RMA items, and TROUT stock movements through approval, arrangement, dispatch, and receiving.",
    overview:
      "Focused on a clear request-to-fulfillment path for operational and service teams that need accountability across approvals, stock arrangement, RMA/TROUT handling, and courier dispatch without enterprise ERP bloat.",
    businessProblem:
      "Requisitions and service stock requests become difficult to trace when approvals, product arrangement, TROUT transfers, and courier updates are handled across separate messages and spreadsheets.",
    roleAndResponsibilities:
      "Process mapping, approval state logic, relational data modeling, prototype architecture, and operational analytics dashboard design.",
    solutionApproach:
      "Created a centralized requisition and stock workflow uniting request entry, approval status, product arrangement, TROUT preparation, courier tracking, pending-reason capture, and management ageing analytics.",
    systemWorkflow: [
      "Team submits a structured internal or RMA requisition with required items and priority",
      "Approvers review pending queue and record approval or revision decisions",
      "Operations tracks product arrangement, TROUT preparation, and courier dispatch",
      "Receiving confirms completion while management dashboard monitors ageing and bottlenecks",
    ],
    technologies: [
      "Workflow Web Prototype",
      "Structured Relational Database Model",
      "Role-Based Access Concept",
      "Operational Analytics UI",
    ],
    features: [
      "Management analytics covering requisition ageing, approval backlog, RMA workload, and TROUT processing",
      "RMA & TROUT workflow visibility across approval, arrangement, preparation, dispatch, and receiving",
      "Searchable end-to-end requisition list consolidating status and pending reasons",
      "Stock issue history and fulfillment audit trail",
      "Role-aware review and operational filtering",
    ],
    screenshots: [
      {
        src: "/assets/pk-tank/projects/csp-requisition-stock-workflow/requisition-analytics.png",
        title: "Management Analytics",
        caption:
          "A consolidated operational view of requisition ageing, approval backlog, RMA workload, TROUT processing, courier activity, and pending demand.",
        alt: "CSP Requisition management analytics dashboard showing requisition ageing and approval backlog",
        sourceUrl:
          "https://pk-tank.com/work/csp-requisition-stock-workflow/requisition-analytics.png",
      },
      {
        src: "/assets/pk-tank/projects/csp-requisition-stock-workflow/requisition-rma-trout.png",
        title: "RMA & TROUT Workflow",
        caption:
          "Provides end-to-end visibility across approval, product arrangement, TROUT preparation, dispatch, receiving, and documented pending reasons.",
        alt: "CSP Requisition RMA and TROUT workflow tracker screen",
        sourceUrl:
          "https://pk-tank.com/work/csp-requisition-stock-workflow/requisition-rma-trout.png",
      },
      {
        src: "/assets/pk-tank/projects/csp-requisition-stock-workflow/requisition-list.png",
        title: "End-to-End Requisition Visibility",
        caption:
          "A structured requisition table uniting approval, arrangement, TROUT, courier, and overall status in one searchable operational view.",
        alt: "Searchable end-to-end requisition list with multi-stage status indicators",
        sourceUrl:
          "https://pk-tank.com/work/csp-requisition-stock-workflow/requisition-list.png",
      },
    ],
    challengesAndLessons: [
      "Real service and distribution workflows stall at specific handoffs — capturing explicit 'pending reasons' makes bottlenecks immediately actionable.",
      "Separating approval status from physical arrangement, TROUT transfer, and courier status reflects how operational teams actually work.",
      "Ageing visibility helps supervisors intervene before overdue requisitions impact customer SLA expectations.",
    ],
    qualitativeOutcome:
      "Demonstrates how operational teams can see exactly where every request stands and keep fulfillment connected to stock records. (Qualitative design benefit; not a published commercial metric.)",
    potentialCustomOutcomes: [
      "Replace scattered approval chat messages with a single traceable requisition and RMA audit trail",
      "Surface ageing bottlenecks and specific pending reasons before customer SLA expectations slip",
      "Connect stock issuance, TROUT transfer preparation, and courier updates in one shared workspace",
    ],
    relatedSlugs: [
      "tailoring-business-management-system",
      "hr-management-platform",
      "ai-technical-support-platform",
    ],
  },
  {
    slug: "tailoring-business-management-system",
    title: "Tailoring Business Management System",
    shortTitle: "Tailoring ERP",
    category: "ERP & Business Software",
    serviceCategory: "Business Workflow & Automation",
    serviceSlug: "business-workflow-automation",
    status: "Demonstration",
    featured: true,
    heroShowcase: false,
    verifiedSource:
      "https://pk-tank.com/work/tailoring-business-management-system",
    summary:
      "A structured operating system demonstration for measurement-led customer orders, garment production stages, delivery tracking, and payment visibility.",
    overview:
      "Explores how a domain-specific business system can organize tailoring and custom-order workflows without forcing the business into a generic retail point-of-sale tool.",
    businessProblem:
      "Tailoring and custom-production businesses frequently coordinate customer details, body measurements, garment notes, workshop assignments, and payments across paper books and chat messages.",
    roleAndResponsibilities:
      "Workflow definition, information architecture, relational data design, guided UI design, and end-to-end system demonstration.",
    solutionApproach:
      "Designed a role-aware web application connecting customer profiles, reusable measurement sets, structured new-order intake, workshop production stages, priority deadlines, and payment/delivery tracking.",
    systemWorkflow: [
      "Staff captures customer profile, garment selection, measurements, and design notes via a guided form",
      "Order moves into production queue with workshop assignment, priority flag, and deadline",
      "Production team updates garment stage through completion and readiness checks",
      "Dashboard tracks active orders, upcoming deliveries, customer balances, and business performance",
    ],
    technologies: [
      "Web Application",
      "Structured Relational Data",
      "Role-Based Workflows",
      "Operational Reporting Interface",
    ],
    features: [
      "Business operations dashboard tracking orders, deliveries, production, customers, and payments",
      "Guided new-order workflow covering garment types, measurements, design notes, and payment details",
      "Production & delivery tracking board with assignments, priorities, and readiness status",
      "Centralized customer and measurement history records",
      "Structured status views reducing duplicate manual entry",
    ],
    screenshots: [
      {
        src: "/assets/pk-tank/projects/tailoring-business-management-system/tailor-dashboard.png",
        title: "Business Operations Dashboard",
        caption:
          "A central view of orders, deliveries, production activity, customers, payments, and overall tailoring-business operations.",
        alt: "Tailoring Business Management System operations dashboard",
        sourceUrl:
          "https://pk-tank.com/work/tailoring-business-management-system/tailor-dashboard.png",
      },
      {
        src: "/assets/pk-tank/projects/tailoring-business-management-system/tailor-new-order.png",
        title: "Structured New Order Workflow",
        caption:
          "A guided order-entry screen covering garment selection, measurements, design notes, customer information, payment, and delivery scheduling.",
        alt: "Structured new order workflow form with garment measurements and pricing",
        sourceUrl:
          "https://pk-tank.com/work/tailoring-business-management-system/tailor-new-order.png",
      },
      {
        src: "/assets/pk-tank/projects/tailoring-business-management-system/tailor-production.png",
        title: "Production & Delivery Tracking",
        caption:
          "Production teams follow garment status, assignments, priority, delivery deadlines, and readiness from one operational view.",
        alt: "Production and delivery tracking screen showing garment stages and deadlines",
        sourceUrl:
          "https://pk-tank.com/work/tailoring-business-management-system/tailor-production.png",
      },
    ],
    challengesAndLessons: [
      "Measurement-driven service businesses need flexible item-level attributes rather than flat SKU tables.",
      "Separating order intake from workshop production tracking keeps both front-desk staff and makers focused on their exact tasks.",
      "Surfacing delivery deadlines and partial payments together prevents missed handovers and billing confusion.",
    ],
    qualitativeOutcome:
      "Shows how one structured operational record reduces duplicate entry and gives business owners clear visibility into order and production status. (Qualitative design benefit; not a published commercial metric.)",
    potentialCustomOutcomes: [
      "Eliminate re-writing customer measurements and order notes across paper books and workshop slips",
      "Give front-desk and production staff shared visibility into deadlines, assignments, and balance payments",
      "Adapt the same custom-order pattern to other service, fabrication, or repair workshops",
    ],
    relatedSlugs: [
      "csp-requisition-stock-workflow",
      "hr-management-platform",
    ],
  },
  {
    slug: "hr-management-platform",
    title: "HR Management Platform",
    shortTitle: "HR Platform",
    category: "ERP & Business Software",
    serviceCategory: "Business Workflow & Automation",
    serviceSlug: "business-workflow-automation",
    status: "Demonstration",
    featured: true,
    heroShowcase: false,
    verifiedSource: "https://pk-tank.com/work/hr-management-platform",
    summary:
      "A focused HR workspace demonstration for employee directories, attendance monitoring, device enrollment, leave workflows, and management summaries.",
    overview:
      "Intentionally scoped around core HR visibility for small and growing organizations rather than bloated enterprise HR suites.",
    businessProblem:
      "Growing companies often store employee profiles, branch assignments, attendance logs, and leave approvals in disconnected files and spreadsheets.",
    roleAndResponsibilities:
      "Feature scoping, employee data modeling, interface design, attendance command workflow, and management reporting demonstration.",
    solutionApproach:
      "Built a unified HR workspace organizing central employee records, branch/department access status, attendance device monitoring, leave requests, and daily workforce summaries.",
    systemWorkflow: [
      "HR maintains central employee records with department, designation, branch, and system access",
      "Attendance command center tracks daily check-ins, late arrivals, and attendance devices",
      "Employees submit leave requests through structured review and approval stages",
      "Management dashboard summarizes workforce presence, pending leave, and routine HR activity",
    ],
    technologies: [
      "Web Interface",
      "Structured Employee Records",
      "Approval Workflow",
      "Attendance & Reporting Views",
    ],
    features: [
      "Central HR operations dashboard for headcount, attendance, late arrivals, and pending leave",
      "Employee directory organizing department, designation, branch, status, and system access",
      "Attendance command center covering monitoring, device management, enrollment, and integration review",
      "Structured leave request and approval workflow concept",
      "Clean management summaries tailored for growing SMEs",
    ],
    screenshots: [
      {
        src: "/assets/pk-tank/projects/hr-management-platform/hrm-dashboard.png",
        title: "Central HR Operations Dashboard",
        caption:
          "A management overview of workforce size, daily attendance, late arrivals, pending leave requests, and routine HR activity.",
        alt: "HR Management Platform central dashboard view",
        sourceUrl:
          "https://pk-tank.com/work/hr-management-platform/hrm-dashboard.png",
      },
      {
        src: "/assets/pk-tank/projects/hr-management-platform/hrm-employees.png",
        title: "Employee Directory & Access",
        caption:
          "Central employee records organize department, designation, branch, employment status, and system-access details.",
        alt: "HR Management Platform employee directory and access table",
        sourceUrl:
          "https://pk-tank.com/work/hr-management-platform/hrm-employees.png",
      },
      {
        src: "/assets/pk-tank/projects/hr-management-platform/hrm-attendance.png",
        title: "Attendance Command Center",
        caption:
          "A centralized workspace designed for attendance monitoring, device management, employee enrollment, and integration review.",
        alt: "HR Management Platform attendance command center screen",
        sourceUrl:
          "https://pk-tank.com/work/hr-management-platform/hrm-attendance.png",
      },
    ],
    challengesAndLessons: [
      "Small organizations need fast daily attendance and leave clarity more than complex payroll or enterprise modules on day one.",
      "Connecting branch/device enrollment status alongside employee profiles simplifies troubleshooting missing attendance logs.",
    ],
    qualitativeOutcome:
      "Illustrates a clear single source of truth for routine employee administration and management visibility. (Qualitative design benefit; not a published commercial metric.)",
    potentialCustomOutcomes: [
      "Centralize employee records, branch assignments, and access details away from scattered spreadsheets",
      "Give managers faster morning visibility into attendance logs, late arrivals, and pending leave",
      "Keep routine HR administration lightweight and easy for small teams to adopt without enterprise complexity",
    ],
    relatedSlugs: [
      "csp-requisition-stock-workflow",
      "tailoring-business-management-system",
    ],
  },
  {
    slug: "technical-product-deployment",
    title: "Technical Product Deployment & Handover",
    shortTitle: "Product Deployment",
    category: "IT & Engineering Operations",
    serviceCategory: "AI & IT Operations Support",
    serviceSlug: "ai-it-operations-support",
    status: "Previously Deployed",
    featured: false,
    heroShowcase: false,
    verifiedSource: "https://pk-tank.com/work",
    summary:
      "Founder's past technical operations experience covering product inspection, deployment coordination, technical documentation, and client handover.",
    overview:
      "Represents verified past hands-on engineering and deployment experience referenced on PK-TANK, informing how PK-TANK structures technical documentation and project coordination today.",
    businessProblem:
      "Technical hardware and system deployments frequently run into avoidable handover friction when pre-deployment inspection, site readiness, and documentation are informal.",
    roleAndResponsibilities:
      "Product inspection, deployment coordination, structured documentation, and client handover support.",
    solutionApproach:
      "Applied structured checklists, verification records, and clear handover documentation so operational teams could maintain deployed systems reliably.",
    systemWorkflow: [
      "Pre-deployment inspection and compatibility verification",
      "Stakeholder coordination across technical and site teams",
      "Structured documentation of configuration and operating procedures",
      "Organized client handover and initial operational support",
    ],
    technologies: [
      "Technical Inspection",
      "Deployment Coordination",
      "Handover Documentation",
      "Operational Checklists",
    ],
    features: [
      "Structured product verification and readiness checklists",
      "Cross-team deployment coordination",
      "Clear post-installation handover packages",
    ],
    screenshots: [],
    challengesAndLessons: [
      "Clear pre-deployment verification prevents costly rework during installation and commissioning.",
      "Written handover records significantly reduce post-deployment support confusion.",
    ],
    qualitativeOutcome:
      "Verified historical engineering and operations experience that directly strengthens PK-TANK's remote technical project coordination and documentation services.",
    potentialCustomOutcomes: [
      "Standardize pre-deployment readiness checks to reduce avoidable installation delays",
      "Leave teams with clear, repeatable handover documentation after system rollouts",
    ],
    relatedSlugs: [
      "network-device-troubleshooting",
      "monitoring-sensor-exploration",
    ],
  },
  {
    slug: "network-device-troubleshooting",
    title: "Network & Device Troubleshooting Operations",
    shortTitle: "Network Diagnostics",
    category: "IT & Engineering Operations",
    serviceCategory: "AI & IT Operations Support",
    serviceSlug: "ai-it-operations-support",
    status: "Previously Deployed",
    featured: false,
    heroShowcase: false,
    verifiedSource: "https://pk-tank.com/work",
    summary:
      "Practical diagnostic investigation across routers, Wi-Fi/LAN interfaces, client devices, printers, and operating environments.",
    overview:
      "Verified past technical support and troubleshooting experience documented on PK-TANK, forming the practical foundation behind our remote IT operations and guided support systems.",
    businessProblem:
      "Recurring connectivity, IP/DHCP/DNS, peripheral, and workstation issues disrupt team productivity when root causes are not isolated systematically.",
    roleAndResponsibilities:
      "Hands-on fault isolation across routers, LAN/Wi-Fi networks, endpoints, printers, and software environments, along with structured resolution guidance.",
    solutionApproach:
      "Isolated issues layer-by-layer — from physical/interface checks and IP/DHCP/DNS diagnostics to device configuration — and translated recurring fixes into repeatable troubleshooting steps.",
    systemWorkflow: [
      "Capture exact symptom, affected devices, and recent configuration changes",
      "Run layered network and device checks (link, IP/DHCP, DNS, gateway, software)",
      "Verify resolution under real user workflow conditions",
      "Document root cause and preventive guidance for future reference",
    ],
    technologies: [
      "Routers & Wi-Fi / LAN",
      "TCP/IP, DHCP & DNS Diagnostics",
      "Workstation & Printer Troubleshooting",
      "Support Documentation",
    ],
    features: [
      "Systematic fault isolation across network and endpoint layers",
      "Clear diagnostic communication for non-technical users",
      "Reusable troubleshooting guides for recurring issues",
    ],
    screenshots: [],
    challengesAndLessons: [
      "Most recurring support escalations stem from skipping simple baseline verification checks.",
      "Translating field troubleshooting knowledge into structured guides dramatically improves team consistency.",
    ],
    qualitativeOutcome:
      "Verified hands-on troubleshooting background informing PK-TANK's Technical Support Systems and Remote IT Operations services.",
    potentialCustomOutcomes: [
      "Turn recurring router, Wi-Fi, LAN, DNS/DHCP, and endpoint fixes into structured diagnostic runbooks",
      "Shorten escalation loops by ensuring consistent baseline troubleshooting checks are documented",
    ],
    relatedSlugs: [
      "ai-technical-support-platform",
      "technical-product-deployment",
    ],
  },
  {
    slug: "business-research-proposals",
    title: "B2B Technology Research & Proposal Coordination",
    shortTitle: "B2B Research & Proposals",
    category: "Websites & Digital Platforms",
    serviceCategory: "Corporate Website Development",
    serviceSlug: "corporate-website-development",
    status: "Previously Deployed",
    featured: false,
    heroShowcase: false,
    verifiedSource: "https://pk-tank.com/work",
    summary:
      "Market and dealer research, structured commercial/technical proposals, BOQ costing organization, and B2B project coordination.",
    overview:
      "Verified past business enablement experience referenced on PK-TANK, supporting technical product launches, vendor comparisons, and clear B2B positioning.",
    businessProblem:
      "Technical products and B2B bids struggle when market research, product documentation, costing sheets, and commercial proposals are disorganized.",
    roleAndResponsibilities:
      "Market and channel research, structured proposal preparation, BOQ organization, and B2B project coordination.",
    solutionApproach:
      "Organized technical specifications, vendor comparisons, costing tables, and client-facing proposals into structured, decision-ready documents.",
    systemWorkflow: [
      "Gather technical specifications, market context, and client requirements",
      "Compile vendor comparisons and structured BOQ/costing inputs",
      "Prepare clear technical and commercial proposal documentation",
      "Coordinate stakeholder revisions and handover materials",
    ],
    technologies: [
      "Technical Documentation",
      "BOQ & Costing Organization",
      "Market & Channel Research",
      "B2B Proposal Architecture",
    ],
    features: [
      "Structured vendor and product comparison matrices",
      "Organized commercial and technical proposal packages",
      "Clear scope and assumption documentation",
    ],
    screenshots: [],
    challengesAndLessons: [
      "Decision-makers respond best to transparent scope, clear assumptions, and well-structured comparisons rather than vague sales language.",
    ],
    qualitativeOutcome:
      "Verified past B2B enablement experience shaping PK-TANK's corporate web positioning and Technical Project Desk offerings.",
    potentialCustomOutcomes: [
      "Organize vendor comparisons, BOQs, and technical specifications into decision-ready documentation",
      "Clarify commercial scope and technical assumptions before project commitments begin",
    ],
    relatedSlugs: [
      "technical-product-deployment",
      "tailoring-business-management-system",
    ],
  },
  {
    slug: "monitoring-sensor-exploration",
    title: "Monitoring & Sensor Interface Exploration",
    shortTitle: "Monitoring & Sensors",
    category: "IT & Engineering Operations",
    serviceCategory: "AI & IT Operations Support",
    serviceSlug: "ai-it-operations-support",
    status: "Prototype",
    featured: false,
    heroShowcase: false,
    verifiedSource: "https://pk-tank.com/work",
    summary:
      "Research and lab experimentation connecting sensors, microprocessors, and web-based monitoring interfaces.",
    overview:
      "A verified research and lab exploration entry from PK-TANK investigating practical telemetry visualization and hardware-to-software monitoring interfaces.",
    businessProblem:
      "Bridging physical sensors and microcontroller telemetry into readable operational monitoring interfaces requires careful signal handling and clear dashboard presentation.",
    roleAndResponsibilities:
      "Sensor and microprocessor experimentation, telemetry formatting, and monitoring interface prototyping.",
    solutionApproach:
      "Explored lightweight sensor telemetry ingestion and clear visual state presentation suitable for technical monitoring prototypes.",
    systemWorkflow: [
      "Read physical sensor inputs on microprocessor hardware",
      "Format telemetry readings and threshold states",
      "Display live status and alerts inside a clean monitoring interface",
    ],
    technologies: [
      "Sensors & Microprocessors",
      "IoT Monitoring Concepts",
      "Telemetry Visualization",
    ],
    features: [
      "Hardware-to-interface telemetry exploration",
      "Threshold and monitoring status layout concepts",
    ],
    screenshots: [],
    challengesAndLessons: [
      "Reliable hardware monitoring starts with clean failure handling and honest distinction between lab prototypes and production safety systems.",
    ],
    qualitativeOutcome:
      "Research and lab prototype work demonstrating multidisciplinary engineering fluency across hardware signals and software dashboards.",
    potentialCustomOutcomes: [
      "Explore practical telemetry dashboards and threshold alerts tailored to non-safety-critical monitoring prototypes",
      "Bridge technical hardware terminology with clear web-based operational interfaces",
    ],
    relatedSlugs: [
      "technical-product-deployment",
      "network-device-troubleshooting",
    ],
  },
  {
    slug: "pk-tank-business-website",
    title: "PK-TANK Business Technology Website",
    shortTitle: "PK-TANK Website",
    category: "Websites & Digital Platforms",
    serviceCategory: "Corporate Website Development",
    serviceSlug: "corporate-website-development",
    status: "Demonstration",
    featured: true,
    heroShowcase: false,
    verifiedSource: "https://pk-tank.com",
    summary: "This website demonstrates an outcome-led service catalog, interactive solution discovery, case studies, recruiter content and a lead management workflow.",
    overview: "PK-TANK's own business website is an example of a service-focused website designed to help visitors understand technology solutions and start a project discussion. The preview itself demonstrates the implemented interface; production inquiry delivery depends on configured infrastructure.",
    businessProblem: "A business needs a professional website that explains its actual services, showcases work, and makes it easy for prospective customers to contact the right person.",
    roleAndResponsibilities: "Owned the PK-TANK business requirements, content strategy and project direction, with AI-assisted implementation and development iteration.",
    solutionApproach: "Organize the visitor journey around practical business challenges, graphical workflows, relevant project evidence and clear contact actions, with a separate public career profile.",
    systemWorkflow: ["Discover services and business problems", "Select a problem in the Solution Finder", "Explore relevant work and deliverables", "Submit a project inquiry or recruiter message", "Review leads in a protected admin dashboard"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "SQLite / Supabase", "Structured SEO metadata"],
    features: ["Responsive service pages and industry solutions", "Interactive solution finder and workload calculator", "Authentic project case studies and CV download", "Validated inquiry form and protected lead dashboard (configuration required)", "Search-friendly URLs and social metadata"],
    screenshots: [],
    challengesAndLessons: ["Explain the customer's desired outcome before technical implementation details.", "Keep recruiter and customer journeys distinct; make project statuses transparent."],
    qualitativeOutcome: "The website itself is the demonstrated deliverable. No conversion metrics or customer results are claimed.",
    potentialCustomOutcomes: ["Create a clearer mobile-friendly service catalog and project portfolio", "Make it easier for visitors to understand services and begin a relevant inquiry"],
    relatedSlugs: ["csp-requisition-stock-workflow", "ai-technical-support-platform"],
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getHeroShowcaseProjects(): ProjectEntry[] {
  return PROJECTS.filter((p) => p.heroShowcase);
}

export function getFeaturedProjects(): ProjectEntry[] {
  return PROJECTS.filter((p) => p.featured);
}
