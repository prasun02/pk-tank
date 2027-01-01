import { publicPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { WorkflowDiagram } from "@/components/WorkflowDiagram";
import { ClientInquiryForm } from "@/components/ClientInquiryForm";

export const metadata: Metadata = publicPageMetadata({
  title:
    "Have a Business Process That Needs Improvement? — Initial Workflow Review",
  description:
    "Describe your manual workflow, technical support bottleneck, or website requirements for a focused initial requirements discussion with PK-TANK.",
  alternates: { canonical: "/consultation" },
});

const DISCUSSION_TOPICS = [
  "Technical support bottlenecks and repeated customer troubleshooting questions",
  "Manual spreadsheet, paper, or chat-based approval workflows",
  "RMA, warranty, requisition, or inventory tracking visibility gaps",
  "Corporate website planning, redesign, or structured inquiry capture",
  "Practical AI knowledge-base or support-triage opportunities",
  "Remote IT operations documentation and technical project coordination",
];

export default function ConsultationPage() {
  return (
    <>
      <section className="bg-navy-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
            Initial Consultation &amp; Workflow Review
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            Have a Business Process That Needs Improvement?
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Start with a focused, limited initial requirements discussion. Share
            what is slowing your team down today and we will help clarify
            whether a workflow system, support tool, or website update makes
            practical sense.
          </p>
        </div>
      </section>

      {/* Process Visualization */}
      <section className="py-14 bg-[#f6f8fb] border-b border-[#dbe4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0a1d3a] mb-8">
            From Initial Discussion to Working Implementation
          </h2>
          <WorkflowDiagram />
        </div>
      </section>

      {/* Two-Column Scope + Form */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#0a1d3a]">
                What You Can Bring to the Discussion
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                You do not need a finished technical specification. Plain-English
                context about who does the work and where delays happen is the
                best starting point.
              </p>
            </div>

            <ul className="space-y-3">
              {DISCUSSION_TOPICS.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl border border-[#dbe4f0] bg-[#f6f8fb] p-5 flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-[#1d5fff] shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-slate-600">
                <p className="font-bold text-[#0a1d3a] mb-1">
                  Transparent Scope Boundary
                </p>
                The initial requirements discussion is a focused introductory
                conversation to assess fit and high-level direction. Full system
                architecture, deep technical audits, and implementation work are
                scoped and agreed separately before work starts.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ClientInquiryForm
              defaultInquiryType="consultation"
              sourcePage="/consultation"
            />
          </div>
        </div>
      </section>
    </>
  );
}
