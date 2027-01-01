import type { ServiceInquiryOption } from "./site";

export interface IndustrySolution {
  slug: string;
  badge: string;
  title: string;
  headline: string;
  summary: string;
  painPoints: {
    title: string;
    detail: string;
  }[];
  practicalSolutions: {
    title: string;
    detail: string;
  }[];
  recommendedServiceSlugs: string[];
  relevantProjectSlugs: string[];
  defaultInquiryService: ServiceInquiryOption;
  seoTitle: string;
  seoDescription: string;
}

export const INDUSTRIES: IndustrySolution[] = [
  {
    slug: "it-service-centers",
    badge: "INDUSTRY 01",
    title: "IT Service Centers",
    headline:
      "Organize Service Intake, Warranty Tracking, and Technical Support Without Enterprise Bloat",
    summary:
      "Help hardware distributors, repair centers, and product-support desks move away from manual logs, repeated troubleshooting questions, and unclear RMA status tracking.",
    painPoints: [
      {
        title: "Manual service and repair records",
        detail:
          "Paper job cards, disconnected spreadsheets, and chat messages make it difficult to locate customer history, serial numbers, or pending repair status.",
      },
      {
        title: "Repeated customer troubleshooting questions",
        detail:
          "Technicians spend hours walking customers through the same router, printer, driver, or connectivity checks instead of handling complex hardware repairs.",
      },
      {
        title: "Warranty and RMA visibility gaps",
        detail:
          "Tracking warranty eligibility, parts arrangement, TROUT transfers, courier dispatches, and supplier returns across multiple handoffs causes delays and disputes.",
      },
      {
        title: "Fragmented product support documentation",
        detail:
          "Diagnostic steps and common fixes remain trapped in individual engineers' heads instead of a shared searchable knowledge base.",
      },
    ],
    practicalSolutions: [
      {
        title: "Structured RMA & Service Intake Workflows",
        detail:
          "Track every unit from intake and approval through arrangement, TROUT preparation, dispatch, and customer handover with clear pending reasons.",
      },
      {
        title: "Guided Troubleshooting & AI-Assisted Support",
        detail:
          "Provide structured, safety-aware diagnostic flows for common product categories while routing hardware faults cleanly to technicians.",
      },
      {
        title: "Searchable Technical Knowledge Base",
        detail:
          "Organize recurring product issues, firmware steps, and warranty rules so junior staff and customers get consistent answers.",
      },
      {
        title: "Clear Customer Communication Checkpoints",
        detail:
          "Standardize status milestones so support staff can answer 'where is my device?' accurately in seconds.",
      },
    ],
    recommendedServiceSlugs: [
      "technical-support-systems",
      "business-workflow-automation",
      "ai-it-operations-support",
    ],
    relevantProjectSlugs: [
      "ai-technical-support-platform",
      "csp-requisition-stock-workflow",
      "network-device-troubleshooting",
    ],
    defaultInquiryService: "Technical Support Systems",
    seoTitle: "Technology & RMA Workflow Solutions for IT Service Centers",
    seoDescription:
      "Practical RMA tracking, warranty workflows, troubleshooting knowledge bases, and guided technical support systems for IT service centers and hardware distributors.",
  },
  {
    slug: "internet-service-providers",
    badge: "INDUSTRY 02",
    title: "Internet Service Providers",
    headline:
      "Connect bandwidth allocation, billing and business operations for ISPs",
    summary:
      "Bring bandwidth purchases and allocations into your business workflow alongside billing, collections, stock, approvals and support coordination.",
    painPoints: [
      { title: "Disconnected bandwidth capacity records", detail: "Purchased links, packages and allocated bandwidth can be difficult to reconcile when tracked separately from commercial operations." },
      {
        title: "Manual operational and field workflows",
        detail:
          "Equipment requests for routers, ONUs, cables, and replacement parts handled over messaging apps lead to stock discrepancies and delayed field dispatches.",
      },
      {
        title: "Scattered internal reporting",
        detail:
          "Supervisors spend valuable time compiling daily installation, fault, and pending-work summaries manually from multiple chat groups and sheets.",
      },
      {
        title: "Requisition and approval bottlenecks",
        detail:
          "Branch or field teams wait without knowing whether a material request is pending approval, awaiting stock arrangement, or already dispatched.",
      },
      {
        title: "Inconsistent Tier-1 customer troubleshooting",
        detail:
          "Common Wi-Fi, slow-speed, DNS, and router issues get escalated prematurely when Tier-1 teams lack structured diagnostic checklists.",
      },
    ],
    practicalSolutions: [
      { title: "ISP ERP & Bandwidth Allocation", detail: "Map purchased capacity and allocation to a structured ERP workflow. Explore the TMT-ERP case study for owner-reported operational scope." },
      {
        title: "Requisition & Stock Movement Tracking",
        detail:
          "Move equipment and material requests through role-based review, approval, stock issuance, and courier tracking with ageing visibility.",
      },
      {
        title: "Tier-1 Network Troubleshooting Knowledge Flows",
        detail:
          "Equip support agents with guided diagnostic trees for slow internet, router disconnects, DHCP/DNS issues, and safe escalation rules.",
      },
      {
        title: "Focused Operational Dashboards",
        detail:
          "Surface pending approvals, backlog ageing, and team attendance or shift records in one reliable management view.",
      },
      {
        title: "Administrative & HR Process Organization",
        detail:
          "Keep branch employee directories, attendance records, and leave requests structured as field and support teams grow.",
      },
    ],
    recommendedServiceSlugs: [
      "business-workflow-automation",
      "technical-support-systems",
      "ai-it-operations-support",
    ],
    relevantProjectSlugs: [
      "tmt-erp",
      "csp-requisition-stock-workflow",
      "ai-technical-support-platform",
      "hr-management-platform",
    ],
    defaultInquiryService: "Business Workflow Automation",
    seoTitle: "Operational Workflow & Support Solutions for ISPs",
    seoDescription:
      "Requisition tracking, internal reporting dashboards, Tier-1 network troubleshooting systems, and administrative workflow software for Internet Service Providers.",
  },
  {
    slug: "small-and-medium-businesses",
    badge: "INDUSTRY 03",
    title: "Small and Medium Businesses",
    headline:
      "Replace Spreadsheet Chaos and Outdated Websites with Practical Digital Operations",
    summary:
      "Help growing SMEs establish a credible online presence, capture inquiries properly, and turn repetitive spreadsheet-driven work into clean, maintainable systems.",
    painPoints: [
      {
        title: "Spreadsheet-dependent daily processes",
        detail:
          "Orders, customer records, employee leave, and stock numbers live in multiple spreadsheet versions with frequent copy-paste mistakes.",
      },
      {
        title: "Informal, untraceable approvals",
        detail:
          "Approvals happen in scattered emails and chat messages, leaving teams unsure what was authorized, when, and by whom.",
      },
      {
        title: "Weak or outdated online presence",
        detail:
          "Websites that look dated on mobile or fail to communicate actual capabilities lose prospective customers before they ever reach out.",
      },
      {
        title: "Unorganized customer inquiries and follow-ups",
        detail:
          "Leads arrive through calls, forms, and social messages with no central tracker, causing slow responses and missed opportunities.",
      },
    ],
    practicalSolutions: [
      {
        title: "Focused Custom Business Applications",
        detail:
          "Digitize your highest-friction workflow first — orders, measurements/jobs, requisitions, or employee management — with clean role-based access.",
      },
      {
        title: "Conversion-Ready Corporate Websites",
        detail:
          "Present services clearly with fast mobile performance, structured inquiry forms, and foundational technical SEO.",
      },
      {
        title: "Lightweight Inquiry & Lead Visibility",
        detail:
          "Capture every web inquiry into one protected dashboard with status tracking, private notes, and follow-up dates.",
      },
      {
        title: "Practical Post-Launch Support",
        detail:
          "Keep software, websites, and everyday technical operations running smoothly through one accountable partner.",
      },
    ],
    recommendedServiceSlugs: [
      "corporate-website-development",
      "business-workflow-automation",
      "ai-it-operations-support",
    ],
    relevantProjectSlugs: [
      "tailoring-business-management-system",
      "hr-management-platform",
      "csp-requisition-stock-workflow",
    ],
    defaultInquiryService: "Business Workflow Automation",
    seoTitle: "Digital Workflow & Corporate Website Solutions for SMEs",
    seoDescription:
      "Replace manual spreadsheets and outdated websites with practical business workflow software, inquiry management, and responsive corporate websites for SMEs.",
  },
];

export function getIndustryBySlug(slug: string): IndustrySolution | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
