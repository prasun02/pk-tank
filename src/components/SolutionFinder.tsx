"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Headphones,
  Globe,
  BarChart3,
  Sparkles,
  Wrench,
  Layers,
} from "lucide-react";
import { PROJECTS } from "@/content/projects";
import { StatusBadge } from "./StatusBadge";
import type { ServiceInquiryOption } from "@/content/site";

interface ChallengeOption {
  id: string;
  label: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  recommendedService: {
    title: string;
    slug: string;
    inquiryParam: ServiceInquiryOption;
  };
  secondaryService?: {
    title: string;
    slug: string;
  };
  practicalBenefits: string[];
  projectSlug: string;
  ctaLabel: string;
}

const CHALLENGES: ChallengeOption[] = [
  { id: "isp-bandwidth", label: "Manage ISP bandwidth", shortDesc: "Purchased capacity, allocations and billing workflows", icon: BarChart3, recommendedService: { title: "ISP ERP & Business Workflow Automation", slug: "business-workflow-automation", inquiryParam: "Business Workflow Automation" }, practicalBenefits: ["Track purchased bandwidth and allocations in a common workflow", "Understand assigned and available capacity", "Connect operational planning with commercial records"], projectSlug: "tmt-erp", ctaLabel: "Discuss ISP Requirements" },
  {
    id: "manual-work",
    label: "Too much manual work",
    shortDesc: "Spreadsheets, paper forms, and chat approvals",
    icon: ClipboardList,
    recommendedService: {
      title: "Business Workflow & Automation",
      slug: "business-workflow-automation",
      inquiryParam: "Business Workflow Automation",
    },
    practicalBenefits: [
      "Replace repetitive spreadsheet entry with one structured digital form",
      "Track every approval stage and pending reason in real time",
      "Reduce copy-paste errors across departments and branches",
    ],
    projectSlug: "csp-requisition-stock-workflow",
    ctaLabel: "Discuss Your Project",
  },
  {
    id: "support-requests",
    label: "Too many customer support requests",
    shortDesc: "Repeated troubleshooting & warranty questions",
    icon: Headphones,
    recommendedService: {
      title: "Technical Support Systems",
      slug: "technical-support-systems",
      inquiryParam: "Technical Support Systems",
    },
    secondaryService: {
      title: "AI & IT Operations Support",
      slug: "ai-it-operations-support",
    },
    practicalBenefits: [
      "Organize recurring answers into a structured troubleshooting knowledge base",
      "Guide customers through safe first-level checks before escalation",
      "Give technicians clean symptom context and structured RMA tracking",
    ],
    projectSlug: "ai-technical-support-platform",
    ctaLabel: "Contact Technical Support",
  },
  {
    id: "professional-website",
    label: "Need a professional website",
    shortDesc: "Outdated presence or weak inquiry conversion",
    icon: Globe,
    recommendedService: {
      title: "Corporate Website Development",
      slug: "corporate-website-development",
      inquiryParam: "Website Development",
    },
    practicalBenefits: [
      "Explain your services clearly to B2B buyers within seconds",
      "Deliver fast, accessible performance on mobile, tablet, and desktop",
      "Capture and qualify incoming leads with spam-protected inquiry forms",
    ],
    projectSlug: "stlogybd",
    ctaLabel: "Discuss Your Project",
  },
  {
    id: "track-operations",
    label: "Cannot track business operations",
    shortDesc: "No live view of orders, stock, or staff",
    icon: BarChart3,
    recommendedService: {
      title: "Business Workflow & Automation",
      slug: "business-workflow-automation",
      inquiryParam: "Business Workflow Automation",
    },
    practicalBenefits: [
      "Unite customer orders, production stages, staff records, and stock views",
      "Spot overdue tasks and approval bottlenecks immediately on one dashboard",
      "Generate clear operational summaries without chasing manual chat updates",
    ],
    projectSlug: "tmt-erp",
    ctaLabel: "Request a Demo",
  },
  {
    id: "ai-tools",
    label: "Need AI-assisted tools",
    shortDesc: "Safe knowledge search & guided assistance",
    icon: Sparkles,
    recommendedService: {
      title: "AI & IT Operations Support",
      slug: "ai-it-operations-support",
      inquiryParam: "AI-Assisted Applications",
    },
    secondaryService: {
      title: "Technical Support Systems",
      slug: "technical-support-systems",
    },
    practicalBenefits: [
      "Build guardrailed AI assistants grounded in your own reviewed documentation",
      "Keep human technicians in control with explicit escalation checkpoints",
      "Start with a practical, focused prototype before committing to full scale",
    ],
    projectSlug: "ai-technical-support-platform",
    ctaLabel: "Request a Demo",
  },
  {
    id: "reliable-it",
    label: "Need reliable IT support",
    shortDesc: "Recurring network, SaaS, or device issues",
    icon: Wrench,
    recommendedService: {
      title: "AI & IT Operations Support",
      slug: "ai-it-operations-support",
      inquiryParam: "IT Operations Support",
    },
    practicalBenefits: [
      "Diagnose recurring router, Wi-Fi, LAN, DNS/DHCP, and SaaS issues methodically",
      "Document verified fixes into reusable runbooks to help reduce repeat incidents",
      "Coordinate vendors, technical comparisons, and ongoing monthly maintenance",
    ],
    projectSlug: "network-device-troubleshooting",
    ctaLabel: "Contact Technical Support",
  },
];

export function SolutionFinder() {
  const [selectedId, setSelectedId] = useState<string>(CHALLENGES[0].id);
  const selected =
    CHALLENGES.find((c) => c.id === selectedId) ?? CHALLENGES[0];
  const project = PROJECTS.find((p) => p.slug === selected.projectSlug);
  const cover = project?.screenshots[0];

  return (
    <div id="solution-finder" className="scroll-mt-24">
      <div className="max-w-2xl mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0fdfa] border border-[#99f6e4] px-3 py-1 text-xs font-semibold text-[#0f766e]">
          Interactive Solution Finder
        </span>
        <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0a1d3a]">
          What challenge is your business facing?
        </h2>
        <p className="mt-2.5 text-base text-slate-600">
          Select your biggest bottleneck below to see the recommended approach,
          authentic work evidence, and a practical next step.
        </p>
      </div>

      {/* 6 Challenge Selector Pills */}
      <div
        role="tablist"
        aria-label="Business challenges"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-7"
      >
        {CHALLENGES.map((item) => {
          const Icon = item.icon;
          const active = item.id === selected.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(item.id)}
              className={`group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all focus-ring ${
                active
                  ? "border-[#1d5fff] bg-[#0a1d3a] text-white shadow-lg shadow-slate-900/10"
                  : "border-[#dce5f0] bg-white text-[#0a1d3a] hover:border-[#3d7bff] hover:bg-[#f7f9fc]"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                  active
                    ? "bg-[#1d5fff] text-white"
                    : "bg-[#eef4ff] text-[#1d5fff] group-hover:bg-[#1d5fff] group-hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="block text-sm font-bold leading-snug">
                  {item.label}
                </span>
                <span
                  className={`mt-1 block text-xs leading-relaxed ${
                    active ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {item.shortDesc}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Dynamic Recommendation Panel */}
      <div
        key={selected.id}
        role="tabpanel"
        className="animate-panel-enter rounded-3xl border border-[#dce5f0] bg-white p-6 sm:p-8 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Recommended Service & Benefits */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
                Recommended Path for &ldquo;{selected.label}&rdquo;
              </p>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-[#0a1d3a]">
                {selected.recommendedService.title}
              </h3>
              {selected.secondaryService && (
                <p className="mt-1 text-xs text-slate-500">
                  Often paired with{" "}
                  <Link
                    href={`/services/${selected.secondaryService.slug}`}
                    className="font-semibold text-[#1d5fff] hover:underline"
                  >
                    {selected.secondaryService.title}
                  </Link>
                </p>
              )}
            </div>

            <ul className="space-y-3">
              {selected.practicalBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#0d9488] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/contact?service=${encodeURIComponent(selected.recommendedService.inquiryParam)}&source=solution-finder:${selected.id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1448d6] transition-colors focus-ring"
              >
                {selected.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/services/${selected.recommendedService.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#c3d2e4] bg-white px-4 py-3 text-sm font-semibold text-[#0a1d3a] hover:border-[#1d5fff] hover:text-[#1d5fff] transition-colors focus-ring"
              >
                Service Details
              </Link>
            </div>
          </div>

          {/* Right: Authentic Project Evidence Card */}
          {project && (
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#dce5f0] bg-[#f7f9fc]">
                {cover ? (
                  <div className="relative aspect-[16/10] w-full bg-[#0a1d3a] border-b border-[#dce5f0]">
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute top-3 left-3">
                      <StatusBadge status={project.status} />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between bg-[#0a1d3a] px-4 py-3 text-white">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2dd4bf]">
                      <Layers className="h-4 w-4" />
                      Verified Technical Record
                    </span>
                    <StatusBadge status={project.status} variant="dark" />
                  </div>
                )}

                <div className="p-4 sm:p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Relevant Authentic Evidence
                  </p>
                  <h4 className="mt-1 text-base font-bold text-[#0a1d3a]">
                    {project.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {project.summary}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#1d5fff] hover:text-[#1448d6]"
                  >
                    Explore Relevant Work
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
