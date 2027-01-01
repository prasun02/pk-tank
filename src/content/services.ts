import type { ServiceInquiryOption } from "./site";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  inquiryService: ServiceInquiryOption;
  tagline: string;
  summary: string;
  whyItMatters: string;
  deliveryModeNote: string;
  targetCustomers: string[];
  commonProblems: string[];
  solutions: string[];
  deliverables: string[];
  relatedProjectSlugs: string[];
  relatedIndustrySlugs: string[];
  faqs: ServiceFAQ[];
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "technical-support-systems",
    code: "SERVICE 01",
    title: "Technical Support Systems",
    shortTitle: "Technical Support",
    inquiryService: "Technical Support Systems",
    tagline:
      "Structured troubleshooting documentation, guided support flows, and RMA workflows that reduce repetitive workload.",
    summary:
      "Turn scattered troubleshooting knowledge, recurring customer questions, and manual warranty tracking into organized, repeatable support systems with clear human escalation.",
    whyItMatters:
      "When troubleshooting steps live only in individual memory or chat logs, every ticket takes longer and service quality varies by who responds.",
    deliveryModeNote:
      "Delivered 100% remotely worldwide — including knowledge architecture, ticket/RMA workflow design, documentation, and prototype implementation.",
    targetCustomers: [
      "IT service companies",
      "Electronics and hardware distributors",
      "Authorized and independent service centers",
      "Technical product-support teams",
      "Small and growing SaaS businesses",
    ],
    commonProblems: [
      "Support staff repeatedly answering the same setup, network, and device questions from scratch",
      "Warranty, RMA, and repair intake tracked manually across paper slips, spreadsheets, and chat messages",
      "Customers lacking clear status updates during product inspection, replacement, or escalation",
      "Troubleshooting steps scattered across PDFs, personal notes, and staff memory",
      "Unclear handoff between front-line support, technical specialists, and stock/logistics teams",
    ],
    solutions: [
      "Customer support knowledge bases structured by product category and symptom",
      "Step-by-step troubleshooting documentation written in clear, safe diagnostic sequences",
      "Guided support systems and AI-assisted technical support prototypes with guardrails",
      "Service ticket intake, categorization, and status workflow design",
      "Warranty and RMA process design covering intake, inspection, TROUT, dispatch, and closure",
      "Clear customer escalation workflows that keep complex or safety-sensitive cases with human engineers",
      "Support process improvement and response consistency templates",
    ],
    deliverables: [
      "Documented support or RMA workflow diagram and role responsibilities",
      "Structured troubleshooting knowledge base or guided support web prototype",
      "Standardized intake forms, diagnostic checklists, and escalation rules",
      "Operational status views for open tickets, pending parts, and ageing cases",
      "Admin and support-team usage guide and handover walkthrough",
    ],
    relatedProjectSlugs: [
      "ai-technical-support-platform",
      "csp-requisition-stock-workflow",
      "network-device-troubleshooting",
    ],
    relatedIndustrySlugs: [
      "it-service-centers",
      "internet-service-providers",
    ],
    faqs: [
      {
        question: "Does an AI-assisted support system replace our human technicians?",
        answer:
          "No. PK-TANK designs guardrailed, retrieval-based support flows that help customers and junior staff handle common checks consistently while preserving clear escalation paths to human engineers for uncertain or hardware-level issues.",
      },
      {
        question: "Can you organize our existing RMA and warranty tracking without buying an expensive enterprise suite?",
        answer:
          "Yes. We map your actual intake, inspection, arrangement, dispatch, and closure stages first, then design a lightweight, role-based workflow system sized for your team.",
      },
      {
        question: "Do we need complete documentation before starting?",
        answer:
          "No. We start by reviewing your most frequent support tickets, common failure modes, and existing manuals so we can structure the highest-impact troubleshooting topics first.",
      },
    ],
    seoTitle: "Technical Support Systems & RMA Workflow Design",
    seoDescription:
      "Knowledge bases, guided troubleshooting systems, service ticket design, RMA workflows, and AI-assisted support prototypes for IT companies, service centers, and SaaS teams.",
  },
  {
    slug: "business-workflow-automation",
    code: "SERVICE 02",
    title: "Business Workflow & Automation",
    shortTitle: "Workflow & Automation",
    inquiryService: "Business Workflow Automation",
    tagline:
      "Replace disconnected spreadsheets, paper forms, and chat approvals with clear, role-based business software.",
    summary:
      "Design and build practical internal web applications for requisitions, approvals, order tracking, inventory coordination, HR operations, and management dashboards.",
    whyItMatters:
      "One structured database and role-based workflow eliminates duplicate entry, missed approvals, and blind spots across daily operations.",
    deliveryModeNote:
      "Delivered remotely with structured discovery, prototype review, iterative development, testing, documentation, and team onboarding.",
    targetCustomers: [
      "Small and medium businesses (SMEs)",
      "Internet service providers (ISPs)",
      "Service and maintenance companies",
      "Product distributors and wholesalers",
      "Internal operations and admin teams",
    ],
    commonProblems: [
      "Critical orders, requisitions, and stock updates trapped in disconnected spreadsheets and messaging threads",
      "Slow or untraceable approval chains with no clear audit history of who approved or issued items",
      "Management lacking real-time visibility into pending requests, production bottlenecks, or staff attendance",
      "Repeated manual data entry between intake forms, internal trackers, and summary reports",
      "Generic off-the-shelf software forcing teams into rigid workflows that do not fit real operations",
    ],
    solutions: [
      "Digital intake forms and structured multi-step operational records",
      "Role-based approval workflows with clear status transitions and activity logs",
      "Business process automation reducing manual copy-paste and status chasing",
      "Operational dashboards focused on pending workload, ageing items, and daily priorities",
      "Requisition, stock movement, and fulfillment tracking systems",
      "Order, production, and service-delivery tracking applications",
      "Essential HR, employee directory, attendance, and leave workflow systems",
    ],
    deliverables: [
      "Process map defining roles, permissions, statuses, and exception paths",
      "Responsive multi-user web application with structured relational database",
      "Searchable operational tables, filters, and role-specific dashboards",
      "Exportable summaries and essential management reporting views",
      "Deployment setup, user documentation, and team training session",
    ],
    relatedProjectSlugs: [
      "tmt-erp",
      "csp-requisition-stock-workflow",
      "tailoring-business-management-system",
      "hr-management-platform",
    ],
    relatedIndustrySlugs: [
      "small-and-medium-businesses",
      "internet-service-providers",
      "it-service-centers",
    ],
    faqs: [
      {
        question: "Should we automate every process at once?",
        answer:
          "Usually no. Starting with one high-friction bottleneck — such as requisitions, order tracking, or service intake — keeps scope controlled, speeds up adoption, and lets your team expand cleanly in phases.",
      },
      {
        question: "Can we keep working smoothly while transitioning off spreadsheets?",
        answer:
          "Yes. We structure data import templates and run a focused testing period with real scenarios so your staff can transition without disrupting active operations.",
      },
      {
        question: "What technology stack do you use for custom workflow applications?",
        answer:
          "We prioritize maintainable, cost-effective stacks such as TypeScript, Next.js/React, Tailwind CSS, and PostgreSQL/Supabase or SQLite — avoiding unnecessary licensing lock-in.",
      },
    ],
    seoTitle: "Business Workflow Automation & Custom Operations Software",
    seoDescription:
      "Custom digital forms, approval workflows, requisition tracking, operational dashboards, and practical business software for SMEs, ISPs, and distributors.",
  },
  {
    slug: "corporate-website-development",
    code: "SERVICE 03",
    title: "Corporate Website Development",
    shortTitle: "Corporate Websites",
    inquiryService: "Website Development",
    tagline:
      "Fast, credible, mobile-ready business websites built to explain your services clearly and convert visitors into inquiries.",
    summary:
      "Plan, design, and build responsive corporate and service-based websites with clean architecture, technical SEO foundations, and reliable inquiry capture.",
    whyItMatters:
      "Potential B2B clients evaluate your credibility in seconds. A slow, outdated, or unclear website costs qualified inquiries before a conversation ever starts.",
    deliveryModeNote:
      "Delivered remotely end-to-end — from content structure and responsive UI engineering to technical SEO, domain/hosting setup, and post-launch care.",
    targetCustomers: [
      "Small and medium businesses upgrading their online presence",
      "B2B service providers and engineering firms",
      "IT distributors, suppliers, and technology companies",
      "Growing startups needing a credible product and service presence",
    ],
    commonProblems: [
      "Outdated or template-heavy websites that fail to explain actual services or build trust",
      "Broken mobile layouts, slow load times, or confusing navigation on smartphones",
      "Contact pages with no structured inquiry qualification, spam protection, or follow-up tracking",
      "Missing technical SEO basics — duplicate titles, missing sitemaps, weak headings, and poor crawlability",
      "Websites that nobody on the team can safely update or maintain after launch",
    ],
    solutions: [
      "Responsive corporate and service-based websites engineered for desktop and mobile",
      "Website redesigns focused on clear positioning, information hierarchy, and conversion pathways",
      "Structured customer inquiry forms with validation, spam protection, and lead logging",
      "Foundational technical SEO: semantic HTML, metadata, XML sitemap, robots.txt, and schema markup",
      "Domain, DNS, SSL, and cost-effective hosting configuration",
      "Ongoing website maintenance, content updates, and performance checks",
    ],
    deliverables: [
      "Information architecture and page-by-page conversion outline",
      "Responsive, accessible, fast-loading production website",
      "Validated inquiry form connected to secure storage and optional email notifications",
      "Technical SEO checklist implementation (meta tags, Open Graph, sitemap, canonicals)",
      "Deployment handover with domain/SSL verification and maintenance guide",
    ],
    relatedProjectSlugs: [
      "stlogybd",
      "think-tank",
      "moner-kotha",
      "pk-tank-business-website",
      "business-research-proposals",
    ],
    relatedIndustrySlugs: ["small-and-medium-businesses"],
    faqs: [
      {
        question: "Do you build websites from scratch or redesign existing sites?",
        answer:
          "Both. If you have an existing site with valuable content or URLs, we audit what should be preserved and plan clean redirects before rebuilding for better speed, clarity, and mobile usability.",
      },
      {
        question: "Do you guarantee first-page Google rankings?",
        answer:
          "No ethical engineer guarantees search rankings. We implement sound technical SEO foundations, clean content structure, fast performance, and crawlable metadata so your site is properly positioned to compete.",
      },
      {
        question: "Can we update text, services, or project entries later?",
        answer:
          "Yes. Content is organized into clean, documented modules so updates can be made safely without redesigning the layout.",
      },
    ],
    seoTitle: "Corporate Website Development & Technical SEO",
    seoDescription:
      "Responsive corporate websites, website redesigns, structured inquiry systems, technical SEO foundations, and ongoing maintenance for B2B companies and SMEs.",
  },
  {
    slug: "ai-it-operations-support",
    code: "SERVICE 04",
    title: "AI & IT Operations Support",
    shortTitle: "AI & IT Operations",
    inquiryService: "AI-Assisted Applications",
    tagline:
      "Practical AI-assisted tools, remote IT troubleshooting guidance, and structured technical coordination.",
    summary:
      "Combine practical IT operations experience with modern AI-assisted workflows — helping teams diagnose recurring technical issues, organize knowledge, and coordinate technical projects smoothly.",
    whyItMatters:
      "Technology operations stall when everyday network, software, and documentation issues pile up with no structured troubleshooting or coordination process.",
    deliveryModeNote:
      "Clear scope distinction: Remote deliverables include AI-assisted prototypes, remote troubleshooting guidance, network/SaaS support documentation, and technical project coordination. Historical on-site hardware repair, installation, and commissioning experience informs this work, while active cross-border engagements are delivered remotely unless local scope is explicitly agreed.",
    targetCustomers: [
      "Remote SaaS and technology companies needing technical operations capacity",
      "SMEs without a dedicated in-house IT operations lead",
      "Engineering and project teams requiring structured technical documentation and coordination",
      "Support teams exploring safe, practical AI knowledge retrieval",
    ],
    commonProblems: [
      "Recurring user, router, Wi-Fi, LAN, DNS/DHCP, printer, or SaaS configuration issues interrupting daily work",
      "AI tools adopted ad-hoc without clear knowledge boundaries, review workflows, or escalation safety",
      "Technical projects lacking structured vendor comparisons, BOQ organization, or clean handover records",
      "Knowledge lost every time an issue is fixed informally without documentation",
    ],
    solutions: [
      "AI-assisted business tools and internal knowledge-base prototypes",
      "Support workflow automation with human-in-the-loop review and escalation",
      "Remote software, SaaS, and network troubleshooting guidance (IP, DHCP, DNS, Wi-Fi, LAN)",
      "Structured troubleshooting runbooks and technical product documentation",
      "IT service coordination, vendor follow-up, and issue testing",
      "Technical project coordination, comparison tables, BOQ assistance, and handover documentation",
    ],
    deliverables: [
      "Scoped AI prototype or knowledge-retrieval workflow with documented guardrails",
      "Standardized IT troubleshooting runbooks and incident documentation templates",
      "Remote diagnostic guidance and documented resolution logs",
      "Structured technical comparison, coordination tracker, or handover package",
    ],
    relatedProjectSlugs: [
      "ai-technical-support-platform",
      "network-device-troubleshooting",
      "technical-product-deployment",
      "monitoring-sensor-exploration",
    ],
    relatedIndustrySlugs: [
      "it-service-centers",
      "internet-service-providers",
      "small-and-medium-businesses",
    ],
    faqs: [
      {
        question: "What is the difference between your remote IT services and past on-site engineering experience?",
        answer:
          "Active international engagements are delivered remotely — covering AI prototypes, SaaS/application support, network diagnostic guidance, documentation, and project coordination. Past on-site installation, commissioning, and hardware experience provides practical real-world context when diagnosing field and operational issues.",
      },
      {
        question: "Do you handle regulated or safety-critical engineering sign-off?",
        answer:
          "No. Technical project research, BOQ organization, and documentation are organizational and coordination support. Regulated or safety-critical final design and sign-off must be performed by appropriately licensed professionals where required.",
      },
      {
        question: "Can we engage PK-TANK on an ongoing monthly basis?",
        answer:
          "Yes. Our Managed Technology Partner model supports ongoing remote troubleshooting, documentation updates, and small workflow improvements.",
      },
    ],
    seoTitle: "AI-Assisted Tools & Remote IT Operations Support",
    seoDescription:
      "AI-assisted support prototypes, knowledge-base automation, remote network and SaaS troubleshooting guidance, technical documentation, and IT coordination.",
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
