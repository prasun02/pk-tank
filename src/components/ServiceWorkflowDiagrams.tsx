"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileSpreadsheet,
  MessageSquare,
  FileText,
  Workflow,
  BarChart3,
  HelpCircle,
  BookOpen,
  Compass,
  UserCheck,
  CheckCircle2,
  Users,
  ShoppingCart,
  Package,
  Receipt,
  CalendarCheck,
  PieChart,
  Globe,
  Search,
  Layers,
  Send,
  AlertCircle,
  Stethoscope,
  Lightbulb,
  FileCheck,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { PROJECTS } from "@/content/projects";
import { StatusBadge } from "./StatusBadge";
import type { ServiceInquiryOption } from "@/content/site";

export type ServiceDiagramKey =
  | "workflow-automation"
  | "technical-support"
  | "business-management"
  | "corporate-website"
  | "it-operations";

export function ServiceWorkflowDiagram({ type }: { type: ServiceDiagramKey }) {
  if (type === "workflow-automation") {
    return (
      <div
        aria-label="Business Workflow Automation diagram: Manual forms, spreadsheets and approvals transform into a centralized digital workflow with dashboards and reporting"
        className="workflow-visual rounded-2xl border border-[#cadbe9] p-5 sm:p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
            Visual Workflow · Automation
          </span>
          <span className="text-[11px] text-slate-500">
            Illustrative flow
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-11 md:items-center">
          {/* Messy Manual Inputs */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Manual Inputs
            </p>
            {[
              { icon: FileText, label: "Paper & Manual Forms" },
              { icon: FileSpreadsheet, label: "Disconnected Sheets" },
              { icon: MessageSquare, label: "Chat Approvals" },
            ].map((item) => (
              <div
                key={item.label}
                className="workflow-input flex items-center gap-2.5 rounded-xl border border-amber-200/80 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 shadow-xs"
              >
                <item.icon className="h-4 w-4 text-amber-600 shrink-0" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          {/* Animated Flow Arrow */}
          <div className="md:col-span-1 flex items-center justify-center">
            <svg
              className="h-8 w-8 md:w-10 text-[#1d5fff] rotate-90 md:rotate-0"
              viewBox="0 0 40 24"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="2"
                y1="12"
                x2="32"
                y2="12"
                stroke="currentColor"
                strokeWidth="2.5"
                className="animate-flow-dash"
              />
              <circle cx="3" cy="12" r="2.7" fill="currentColor" className="workflow-packet" />
              <path
                d="M27 6L35 12L27 18"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Centralized Digital Workflow Hub */}
          <div className="md:col-span-3">
            <div className="workflow-hub rounded-2xl border-2 border-[#1d5fff] bg-[#0a1d3a] p-4 text-white text-center shadow-md animate-pulse-node">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d5fff] mb-2.5">
                <Workflow className="h-5 w-5 text-white" />
              </div>
              <p className="text-sm font-bold">Central Digital Workflow</p>
              <p className="mt-1 text-[11px] text-slate-300 leading-relaxed">
                Structured forms · Role approvals · Audit history
              </p>
            </div>
          </div>

          {/* Animated Flow Arrow */}
          <div className="md:col-span-1 flex items-center justify-center">
            <svg
              className="h-8 w-8 md:w-10 text-[#0d9488] rotate-90 md:rotate-0"
              viewBox="0 0 40 24"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="2"
                y1="12"
                x2="32"
                y2="12"
                stroke="currentColor"
                strokeWidth="2.5"
                className="animate-flow-dash"
              />
              <circle cx="3" cy="12" r="2.7" fill="currentColor" className="workflow-packet" />
              <path
                d="M27 6L35 12L27 18"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Outputs */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
              Clear Outcomes
            </p>
            <div className="rounded-xl border border-[#99f6e4] bg-white p-3 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0a1d3a]">
                <BarChart3 className="h-4 w-4 text-[#0d9488]" />
                Live Operational Dashboards
              </div>
              <div className="workflow-bars mt-2.5 flex items-end gap-1.5 h-8">
                <span className="w-1/4 h-4 rounded-sm bg-[#dbe7ff]" />
                <span className="w-1/4 h-6 rounded-sm bg-[#93c5fd]" />
                <span className="w-1/4 h-5 rounded-sm bg-[#2dd4bf]" />
                <span className="w-1/4 h-8 rounded-sm bg-[#1d5fff]" />
              </div>
            </div>
            <div className="workflow-outcome rounded-xl border border-[#99f6e4] bg-[#f0fdfa] px-3 py-2.5 text-xs font-semibold text-[#0f766e] flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Instant Status &amp; Exportable Reports
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "technical-support") {
    const steps = [
      { icon: HelpCircle, title: "Customer Question", sub: "Natural language or category", accent: "bg-[#eef4ff] text-[#1d5fff]" },
      { icon: BookOpen, title: "Knowledge Base", sub: "Verified product docs", accent: "bg-[#eef4ff] text-[#1d5fff]" },
      { icon: Compass, title: "Guided Checks", sub: "Safe step-by-step checks", accent: "bg-[#f0fdfa] text-[#0d9488]" },
      { icon: UserCheck, title: "Human Escalation", sub: "Complex & RMA handoff", accent: "bg-[#0a1d3a] text-[#2dd4bf]" },
      { icon: CheckCircle2, title: "Resolution", sub: "Logged & documented", accent: "bg-emerald-50 text-emerald-700" },
    ];
    return (
      <div
        aria-label="Technical Support Systems diagram: Customer question flows through knowledge base, guided troubleshooting, human escalation, and resolution"
        className="workflow-visual rounded-2xl border border-[#cadbe9] p-5 sm:p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
            Visual Workflow · Guided Support Pipeline
          </span>
          <span className="text-[11px] text-slate-500">
            Human-in-the-loop guardrails
          </span>
        </div>

        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-xl border border-[#dce5f0] bg-white p-3.5 shadow-xs"
            >
              <div className="flex items-center justify-between mb-2.5">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-lg ${step.accent}`}
                >
                  <step.icon className="h-4 w-4" />
                </span>
                <span className="font-mono text-[11px] font-bold text-slate-400">
                  0{i + 1}
                </span>
              </div>
              <p className="text-xs font-bold text-[#0a1d3a]">{step.title}</p>
              <p className="mt-1 text-[11px] text-slate-500 leading-snug">
                {step.sub}
              </p>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 h-5 w-5 items-center justify-center rounded-full bg-white border border-[#dce5f0] text-[#1d5fff]"
                >
                  <ArrowRight className="h-3 w-3" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (type === "business-management") {
    const modules = [
      { icon: Users, label: "Customers" },
      { icon: ShoppingCart, label: "Sales & Orders" },
      { icon: Package, label: "Inventory" },
      { icon: Receipt, label: "Billing" },
      { icon: CalendarCheck, label: "Staff & HR" },
      { icon: PieChart, label: "Reporting" },
    ];
    return (
      <div
        aria-label="Business Management Software diagram: Customers, sales, inventory, billing, staff and reporting connected through one unified business system"
        className="workflow-visual rounded-2xl border border-[#cadbe9] p-5 sm:p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
            Visual Architecture · Connected Modules
          </span>
          <span className="text-[11px] text-slate-500">
            Single source of truth
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
            {modules.slice(0, 3).map((m) => (
              <div
                key={m.label}
                className="flex items-center gap-2.5 rounded-xl border border-[#dce5f0] bg-white px-3.5 py-2.5 text-xs font-bold text-[#0a1d3a] shadow-xs"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef4ff] text-[#1d5fff]">
                  <m.icon className="h-4 w-4" />
                </span>
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="w-full rounded-2xl border-2 border-[#0d9488] bg-[#0a1d3a] p-5 text-center text-white shadow-md animate-pulse-node">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0d9488] text-white font-bold text-sm mb-2">
                PK
              </span>
              <p className="text-sm font-extrabold">Unified Business System</p>
              <p className="mt-1 text-[11px] text-slate-300">
                Shared database · Role access · Live sync
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
            {modules.slice(3, 6).map((m) => (
              <div
                key={m.label}
                className="flex items-center gap-2.5 rounded-xl border border-[#dce5f0] bg-white px-3.5 py-2.5 text-xs font-bold text-[#0a1d3a] shadow-xs"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f0fdfa] text-[#0d9488]">
                  <m.icon className="h-4 w-4" />
                </span>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "corporate-website") {
    const journey = [
      { icon: Search, label: "1. Discover Services", detail: "Clear SEO pages & positioning" },
      { icon: Layers, label: "2. Explore Real Work", detail: "Authentic screens & case studies" },
      { icon: Globe, label: "3. Build Confidence", detail: "Fast mobile & desktop clarity" },
      { icon: Send, label: "4. Submit Inquiry", detail: "Validated lead saved to dashboard" },
    ];
    return (
      <div
        aria-label="Corporate Website Development diagram: Visitors discover services, explore authentic work, build confidence, and submit inquiries"
        className="workflow-visual rounded-2xl border border-[#cadbe9] p-5 sm:p-6"
      >
        <div className="rounded-xl border border-[#dce5f0] bg-white overflow-hidden shadow-xs">
          <div className="flex items-center justify-between border-b border-[#eef3f9] bg-[#0a1d3a] px-4 py-2 text-white">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-500" />
              <span className="h-2 w-2 rounded-full bg-slate-500" />
              <span className="h-2 w-2 rounded-full bg-[#2dd4bf]" />
            </div>
            <span className="font-mono text-[11px] text-slate-300">
              your-business-website.com
            </span>
            <span className="text-[10px] text-[#2dd4bf] font-semibold">
              SEO + Mobile Ready
            </span>
          </div>

          <div className="p-4 sm:p-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((stage, idx) => (
              <div
                key={stage.label}
                className={`rounded-xl border p-3.5 ${
                  idx === 3
                    ? "border-[#1d5fff] bg-[#eef4ff]"
                    : "border-[#eef3f9] bg-[#f7f9fc]"
                }`}
              >
                <stage.icon
                  className={`h-4 w-4 mb-2 ${
                    idx === 3 ? "text-[#1d5fff]" : "text-[#0d9488]"
                  }`}
                />
                <p className="text-xs font-bold text-[#0a1d3a]">
                  {stage.label}
                </p>
                <p className="mt-1 text-[11px] text-slate-600">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // it-operations
  const itSteps = [
    { icon: AlertCircle, title: "Issue Identification", sub: "Capture symptoms & scope" },
    { icon: Stethoscope, title: "Diagnosis", sub: "Layered network & SaaS checks" },
    { icon: Lightbulb, title: "Recommendations", sub: "Practical fix & risk review" },
    { icon: FileCheck, title: "Documentation", sub: "Reusable runbooks & logs" },
    { icon: RefreshCw, title: "Follow-Up", sub: "Verify stability & prevent repeat" },
  ];
  return (
    <div
      aria-label="IT Operations Support diagram: Issue identification flows through diagnosis, recommendations, documentation, and follow-up"
      className="workflow-visual rounded-2xl border border-[#cadbe9] p-5 sm:p-6"
    >
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
          Visual Workflow · Remote IT Operations Cycle
        </span>
        <span className="text-[11px] text-slate-500">
          Structured fault resolution
        </span>
      </div>

      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {itSteps.map((step, i) => (
          <li
            key={step.title}
            className="rounded-xl border border-[#dce5f0] bg-white p-3.5 shadow-xs"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef4ff] text-[#1d5fff]">
                <step.icon className="h-4 w-4" />
              </span>
              <span className="font-mono text-[11px] font-bold text-[#0d9488]">
                0{i + 1}
              </span>
            </div>
            <p className="text-xs font-bold text-[#0a1d3a]">{step.title}</p>
            <p className="mt-1 text-[11px] text-slate-500 leading-snug">
              {step.sub}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

interface ServiceShowcaseTab {
  key: ServiceDiagramKey;
  label: string;
  headline: string;
  summary: string;
  serviceHref: string;
  inquiryService: ServiceInquiryOption;
  projectSlug: string;
}

const SHOWCASE_TABS: ServiceShowcaseTab[] = [
  {
    key: "workflow-automation",
    label: "Workflow Automation",
    headline: "Turn Scattered Forms & Sheets Into One Trackable Workflow",
    summary:
      "Manual forms, spreadsheets, and chat approvals move into a centralized role-based web system with live dashboards and clear reporting.",
    serviceHref: "/services/business-workflow-automation",
    inquiryService: "Business Workflow Automation",
    projectSlug: "csp-requisition-stock-workflow",
  },
  {
    key: "technical-support",
    label: "Technical Support",
    headline: "Answer Routine Support Faster Without Losing Human Control",
    summary:
      "Connect customer questions to a structured knowledge base and guided diagnostics while routing complex hardware or RMA issues cleanly to technicians.",
    serviceHref: "/services/technical-support-systems",
    inquiryService: "Technical Support Systems",
    projectSlug: "ai-technical-support-platform",
  },
  {
    key: "business-management",
    label: "Business Software",
    headline: "Connect Customers, Orders, Inventory, Staff & Reporting",
    summary:
      "Purpose-built operational workspaces tailored to how your team actually works — avoiding oversized, rigid enterprise software.",
    serviceHref: "/services/business-workflow-automation",
    inquiryService: "Business Workflow Automation",
    projectSlug: "tailoring-business-management-system",
  },
  {
    key: "corporate-website",
    label: "Corporate Websites",
    headline: "Turn Website Visitors Into Qualified Business Inquiries",
    summary:
      "Fast, accessible, mobile-first corporate sites engineered to explain your services clearly, showcase authentic proof, and capture structured leads.",
    serviceHref: "/services/corporate-website-development",
    inquiryService: "Website Development",
    projectSlug: "pk-tank-business-website",
  },
  {
    key: "it-operations",
    label: "IT Operations",
    headline: "Diagnose, Document & Prevent Recurring Technical Disruptions",
    summary:
      "Structured remote troubleshooting for networks, SaaS tools, and user environments — backed by clear documentation and practical follow-up.",
    serviceHref: "/services/ai-it-operations-support",
    inquiryService: "IT Operations Support",
    projectSlug: "network-device-troubleshooting",
  },
];

export function InteractiveServiceShowcase() {
  const [activeKey, setActiveKey] =
    useState<ServiceDiagramKey>("workflow-automation");
  const active =
    SHOWCASE_TABS.find((t) => t.key === activeKey) ?? SHOWCASE_TABS[0];
  const project = PROJECTS.find((p) => p.slug === active.projectSlug);
  const shot = project?.screenshots[0];

  return (
    <div>
      {/* Clean SaaS Pill Tabs */}
      <div
        role="tablist"
        aria-label="Graphical service explanations"
        className="flex flex-wrap gap-2 mb-7"
      >
        {SHOWCASE_TABS.map((tab) => {
          const selected = tab.key === active.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveKey(tab.key)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all focus-ring ${
                selected
                  ? "bg-[#0a1d3a] text-white border-[#0a1d3a] shadow-sm"
                  : "bg-white text-slate-700 border-[#dce5f0] hover:border-[#1d5fff] hover:text-[#1d5fff]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Visual Explanation Container */}
      <div
        key={active.key}
        role="tabpanel"
        className="animate-panel-enter rounded-3xl border border-[#dce5f0] bg-white p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0a1d3a]">
              {active.headline}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
              {active.summary}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href={`/contact?service=${encodeURIComponent(active.inquiryService)}&source=service-diagram:${active.key}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1d5fff] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#1448d6]"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={active.serviceHref}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#c3d2e4] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0a1d3a] hover:border-[#1d5fff] hover:text-[#1d5fff]"
              >
                View Full Service
              </Link>
            </div>
          </div>

          {project && (
            <div className="lg:col-span-5">
              <Link
                href={`/projects/${project.slug}`}
                className="group block overflow-hidden rounded-2xl border border-[#dce5f0] bg-[#0a1d3a] shadow-xs"
              >
                {shot ? <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <StatusBadge status={project.status} />
                  </div>
                </div> : <div className="flex min-h-40 flex-col justify-center gap-2 bg-[#eef4ff] p-5 text-[#0a1d3a]"><p className="text-xs font-semibold text-[#0f766e]">Website demonstration</p><p className="text-base font-bold">{project.title}</p><p className="text-sm">{project.summary}</p><StatusBadge status={project.status} /></div>}
                <div className="flex items-center justify-between bg-[#0a1d3a] px-3.5 py-2.5 text-xs text-white">
                  <span className="font-semibold truncate">{project.title}</span>
                  <span className="text-[#2dd4bf] shrink-0 ml-2 font-semibold">
                    View Case Study →
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Dedicated Animated Graphical Diagram */}
        <ServiceWorkflowDiagram type={active.key} />
      </div>
    </div>
  );
}
