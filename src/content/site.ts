export interface ServicePackageOffer {
  id: string;
  badge: string;
  name: string;
  highlight?: boolean;
  startingPrice: string;
  priceNote: string;
  whoItIsFor: string;
  businessProblem: string;
  expectedDeliverables: string[];
  featuresIncluded: string[];
  scopeLimitations: string[];
  supportOptions: string;
  howToBegin: string;
  serviceParam: ServiceInquiryOption;
  budgetParam: string;
}

export const SITE_CONFIG = {
  brandName: "PK-TANK",
  descriptor: "Business Technology & SaaS Solutions",
  positioning: "Practical Technology Solutions. Real Engineering Experience.",
  primaryHeadline:
    "Simplify Your Business. Automate Your Work. Grow with Technology.",
  slogan: "Build Smarter. Work Better.",
  heroSupportingText:
    "Replace disconnected spreadsheets, repetitive support questions, and outdated websites with clear workflows, practical web software, and dependable technical support.",
  location: "Bangladesh • Remote Worldwide",
  areaServed: ["Bangladesh", "Worldwide"],
  primarySiteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://pk-tank.com",
  portfolioSiteUrl: "https://pk-tank.com/experience",
  ogImage: "/assets/pk-tank/brand/og.png",
  iconPath: "/assets/pk-tank/brand/icon.png",
  founder: {
    name: "Prasun Samadder",
    initials: "PS",
    role: "Founder, PK-TANK",
    title: "Business Technology & SaaS Solutions Specialist",
    quote:
      "Build practical technology that helps businesses work smarter, reduce manual effort and operate with better visibility.",
  },
  // Populate verified public contact & social links when ready.
  // Empty strings are intentionally omitted from the UI rather than fabricated.
  contact: {
    publicEmail: "prasun.fiv@gmail.com",
    phone: "",
    linkedinUrl: "https://www.linkedin.com/in/prasun-samadder/",
    githubUrl: "",
  },
  workingPrinciples: [
    {
      number: "01",
      title: "Practical over impressive",
      description:
        "The useful workflow matters more than unnecessary technical complexity.",
    },
    {
      number: "02",
      title: "Evidence over claims",
      description:
        "Projects, experience, and results are described with accurate status and without invented metrics.",
    },
    {
      number: "03",
      title: "Clarity over ambiguity",
      description:
        "Scope, exclusions, assumptions, and responsibilities are clarified before delivery begins.",
    },
    {
      number: "04",
      title: "Support beyond launch",
      description:
        "Technology becomes valuable through adoption, documentation, troubleshooting, and continuous improvement.",
    },
  ],
  processSteps: [
    {
      step: "01",
      title: "Understand Requirements",
      description:
        "Clarify the operational bottleneck, the people involved, and the practical outcome required.",
    },
    {
      step: "02",
      title: "Review Existing Process",
      description:
        "Examine current spreadsheets, tickets, tools, and handoffs to find where effort or visibility is lost.",
    },
    {
      step: "03",
      title: "Define a Practical Solution",
      description:
        "Outline a realistic workflow, system structure, or support improvement without unnecessary bloat.",
    },
    {
      step: "04",
      title: "Agree on Scope & Deliverables",
      description:
        "Confirm clear deliverables, timeline, assumptions, and responsibilities before implementation starts.",
    },
    {
      step: "05",
      title: "Implement & Test",
      description:
        "Build, test across real scenarios, document usage, and provide structured handover and ongoing support.",
    },
  ],
  servicePackages: [
    {
      id: "digital-launch",
      badge: "START",
      name: "Digital Launch",
      startingPrice: "Starting from BDT 15,000",
      priceNote:
        "Bangladesh baseline starting price; international engagements are quoted in USD or agreed currency based on confirmed scope.",
      whoItIsFor:
        "Small and medium businesses, service providers, and distributors needing a fast, credible corporate website.",
      businessProblem:
        "Outdated, slow, or mobile-broken websites that fail to explain services clearly or capture qualified inquiries.",
      expectedDeliverables: [
        "Responsive corporate website (desktop, tablet & mobile)",
        "Structured inquiry form with validation and spam protection",
        "Foundational technical SEO setup (metadata, sitemap, robots.txt)",
        "Domain, SSL, and deployment configuration",
      ],
      featuresIncluded: [
        "Clear service positioning and conversion CTAs",
        "Fast static/modern web performance",
        "Accessible navigation and semantic HTML",
        "Basic handover guide for future content updates",
      ],
      scopeLimitations: [
        "Does not include custom multi-user ERP modules or third-party paid licenses",
        "Client supplies authentic brand copy, logos, and product photography",
        "SEO setup provides clean technical foundations, not guaranteed search rankings",
      ],
      supportOptions:
        "Includes basic post-launch handover support; optional monthly maintenance available under Technology Partner.",
      howToBegin:
        "Share your current website (if any), target audience, and key services via a short requirements inquiry.",
      budgetParam: "BDT 15,000 – 40,000",
      serviceParam: "Website Development",
    },
    {
      id: "business-system",
      badge: "GROW",
      name: "Business System",
      highlight: true,
      startingPrice: "Starting from BDT 40,000",
      priceNote:
        "Baseline starting point for a focused Phase-1 workflow system; final quote confirmed after process review.",
      whoItIsFor:
        "SMEs, ISPs, IT service centers, and distributors outgrowing spreadsheets, paper forms, and chat approvals.",
      businessProblem:
        "Manual order tracking, untraceable requisitions/approvals, RMA visibility gaps, and slow operational reporting.",
      expectedDeliverables: [
        "Mapped role-based workflow and relational database design",
        "Focused multi-user web application (orders, requisitions, RMA, or HR)",
        "Searchable operational tables and management summary dashboard",
        "Deployment setup, testing walkthrough, and user documentation",
      ],
      featuresIncluded: [
        "Role-based user access and status tracking",
        "Structured intake forms and approval audit history",
        "Filterable operational views and CSV/report exports",
        "Basic team onboarding session",
      ],
      scopeLimitations: [
        "Focused on one high-friction Phase-1 workflow rather than a full enterprise ERP suite",
        "External accounting/banking/legacy ERP integrations scoped separately if needed",
        "Hosting or third-party database subscriptions are billed directly to the client",
      ],
      supportOptions:
        "Includes launch handover and bug-fix window; ongoing improvements available via monthly Technology Partner support.",
      howToBegin:
        "Start with a focused initial workflow review describing your current spreadsheets, roles, and bottlenecks.",
      budgetParam: "BDT 40,000 – 100,000",
      serviceParam: "Business Workflow Automation",
    },
    {
      id: "technology-partner",
      badge: "MANAGED",
      name: "Technology Partner",
      startingPrice: "Starting from BDT 3,000 / month",
      priceNote:
        "Monthly retainer baseline for light ongoing support; larger remote IT/SaaS operations retainers are quoted per workload.",
      whoItIsFor:
        "Growing businesses wanting one dependable remote technology partner for ongoing website, software, and IT assistance.",
      businessProblem:
        "Recurring minor website updates, user support interruptions, network/SaaS issues, and unorganized technical documentation.",
      expectedDeliverables: [
        "Regular website and web-application maintenance checks",
        "Remote user assistance and structured troubleshooting guidance",
        "Minor content, form, or workflow adjustments",
        "Organized troubleshooting notes and technical coordination",
      ],
      featuresIncluded: [
        "Direct remote communication channel",
        "Router, Wi-Fi, LAN, DNS/DHCP, and SaaS diagnostic guidance",
        "Documentation updates for recurring issues",
        "Predictable monthly scope boundaries",
      ],
      scopeLimitations: [
        "Remote delivery only unless local on-site terms are explicitly agreed",
        "Major new software features or full redesigns are scoped as separate projects",
        "Does not cover 24/7 emergency SLA or licensed/regulated engineering sign-off",
      ],
      supportOptions:
        "Flexible month-to-month support aligned with agreed response windows and monthly scope.",
      howToBegin:
        "Describe your current tools, team size, and recurring technical support needs to confirm a practical monthly plan.",
      budgetParam: "Monthly Support Retainer",
      serviceParam: "IT Operations Support",
    },
  ] as ServicePackageOffer[],
  quoteBasedServices: [
    {
      code: "01",
      title: "AI Technical Support Prototypes",
      description:
        "Guardrailed knowledge retrieval and guided troubleshooting flows scoped around your actual product documentation.",
      serviceParam: "AI-Assisted Applications" as ServiceInquiryOption,
    },
    {
      code: "02",
      title: "Technical Support & RMA Architecture",
      description:
        "Ticket workflow design, knowledge base organization, and service-center RMA lifecycle systems.",
      serviceParam: "Technical Support Systems" as ServiceInquiryOption,
    },
    {
      code: "03",
      title: "Technical Project Coordination",
      description:
        "Structured vendor comparison, BOQ organization, technical documentation, and handover readiness.",
      serviceParam: "IT Operations Support" as ServiceInquiryOption,
    },
  ],
} as const;

export const SERVICE_INQUIRY_OPTIONS = [
  "Technical Support Systems",
  "Business Workflow Automation",
  "Website Development",
  "AI-Assisted Applications",
  "IT Operations Support",
  "Other",
] as const;

export type ServiceInquiryOption = (typeof SERVICE_INQUIRY_OPTIONS)[number];

export type BudgetCurrency = "BDT" | "USD";

/**
 * Currency-appropriate budget options — separated cleanly by currency
 * to avoid misleading USD/BDT exchange equivalences.
 */
export const BUDGET_OPTIONS_BY_CURRENCY: Record<BudgetCurrency, readonly string[]> =
  {
    BDT: [
      "Need scope guidance first",
      "Under BDT 15,000",
      "BDT 15,000 – 40,000",
      "BDT 40,000 – 100,000",
      "BDT 100,000+",
      "Monthly Support Retainer",
    ],
    USD: [
      "Need scope guidance first",
      "Under $500",
      "$500 – $1,500",
      "$1,500 – $5,000",
      "$5,000+",
      "Monthly Support Retainer",
    ],
  };

export const TIMELINE_OPTIONS = [
  "Flexible / Exploring options",
  "Within 2–4 weeks",
  "1–2 months",
  "2–3+ months",
  "Ongoing monthly support",
] as const;

export const CONTACT_METHOD_OPTIONS = [
  "Email",
  "WhatsApp",
  "Video Call (Google Meet / Zoom)",
  "LinkedIn",
] as const;
