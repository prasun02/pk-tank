import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Headphones,
  Workflow,
  Globe,
  Cpu,
} from "lucide-react";
import { SERVICES } from "@/content/services";
import { WorkflowDiagram } from "@/components/WorkflowDiagram";
import { ServicePackagesSection } from "@/components/ServicePackagesSection";
import { InteractiveServiceShowcase } from "@/components/ServiceWorkflowDiagrams";

export const metadata: Metadata = publicPageMetadata({
  title: "Technology Services & Structured Packages",
  description:
    "Explore PK-TANK's visual service workflows and clearly structured offers: Technical Support Systems, Business Workflow Automation, Corporate Websites, and AI & IT Operations Support.",
  alternates: { canonical: "/services" },
});

const SERVICE_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "technical-support-systems": Headphones,
  "business-workflow-automation": Workflow,
  "corporate-website-development": Globe,
  "ai-it-operations-support": Cpu,
};

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="bg-navy-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
            Technology Services &amp; Packages
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            Practical Technology Services Designed for Everyday Operations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Whether you need organized technical support workflows, custom
            internal software, a credible corporate website, or remote AI and IT
            operations assistance, every offer defines clear deliverables and
            honest scope boundaries.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1448d6]"
            >
              View Structured Packages
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* Visual Interactive Service Explanations */}
      <section className="py-16 bg-[#f7f9fc] border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a1d3a] mb-6">
            How Each Service Works Visually
          </h2>
          <InteractiveServiceShowcase />
        </div>
      </section>

      {/* Four Major Service Pillars */}
      <section className="py-16 bg-white border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
              Dedicated Service Pillars
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0a1d3a]">
              Deep-Dive Into Each Capability
            </h2>
          </div>

          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.slug] || Workflow;
            return (
              <article
                key={service.slug}
                className="rounded-3xl border border-[#dce5f0] bg-white p-6 sm:p-8 shadow-sm hover:border-[#1d5fff] transition-colors"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef4ff] text-[#1d5fff]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[#0f766e]">
                        {service.code}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold text-[#0a1d3a]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                    <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                      {service.deliveryModeNote}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#0a1d3a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#10294e]"
                      >
                        Full Service Details
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.inquiryService)}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#c3d2e4] px-4 py-2.5 text-sm font-semibold text-[#0a1d3a] hover:border-[#1d5fff] hover:text-[#1d5fff]"
                      >
                        Discuss Your Project
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl bg-[#f7f9fc] border border-[#eef3f9] p-5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                        Target Customers
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {service.targetCustomers.map((c) => (
                          <li key={c} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#1d5fff] shrink-0" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#f7f9fc] border border-[#eef3f9] p-5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                        Core Deliverables
                      </h4>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {service.deliverables.slice(0, 4).map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Full Structured Service Packages (All 7 Points Expanded) */}
      <section className="py-16 bg-[#f7f9fc] border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicePackagesSection compact={false} />
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#0a1d3a] mb-8">
            Our Five-Step Engagement Process
          </h2>
          <WorkflowDiagram />
        </div>
      </section>
    </>
  );
}
