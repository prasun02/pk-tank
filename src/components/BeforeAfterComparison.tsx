"use client";

import { useState } from "react";
import Link from "next/link";
import {
  XCircle,
  CheckCircle2,
  ArrowRight,
  Info,
  Shuffle,
  Layers,
} from "lucide-react";

const BEFORE_ITEMS = [
  {
    title: "Disconnected spreadsheets",
    detail: "Multiple file versions across staff with manual copy-paste and missing updates.",
  },
  {
    title: "Repeated communication",
    detail: "Staff spend hours asking in chat where orders, approvals, or tickets currently stand.",
  },
  {
    title: "Manual approvals",
    detail: "Informal sign-offs buried in messages with no reliable audit trail.",
  },
  {
    title: "Delayed reporting",
    detail: "Supervisors manually compile weekly summaries from scattered records.",
  },
  {
    title: "Unorganized support requests",
    detail: "Customers repeat the same issues while troubleshooting steps stay in individual memory.",
  },
];

const AFTER_ITEMS = [
  {
    title: "Connected digital records",
    detail: "One structured database uniting intake, updates, and history across roles.",
  },
  {
    title: "Structured approvals",
    detail: "Role-based review queues with clear pending reasons and timestamped decisions.",
  },
  {
    title: "Status visibility",
    detail: "Every team member sees exactly where requests, orders, or RMA units stand.",
  },
  {
    title: "Organized support workflows",
    detail: "Guided troubleshooting checklists with clean human escalation when needed.",
  },
  {
    title: "Useful operational reports",
    detail: "Focused management views generated directly from daily workflow records.",
  },
];

export function BeforeAfterComparison() {
  const [focusView, setFocusView] = useState<"both" | "before" | "after">(
    "both"
  );

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef4ff] border border-[#dbe7ff] px-3 py-1 text-xs font-semibold text-[#1448d6]">
            Illustrative Workflow Transformation
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0a1d3a]">
            From Operational Friction to Clear Digital Flow
          </h2>
          <p className="mt-2 text-base text-slate-600">
            See how everyday manual bottlenecks compare with a structured
            PK-TANK workflow implementation.
          </p>
        </div>

        {/* Interactive Focus Switcher */}
        <div
          role="group"
          aria-label="Comparison view mode"
          className="inline-flex rounded-xl border border-[#dce5f0] bg-white p-1 self-start"
        >
          {(
            [
              { id: "both", label: "Side-by-Side" },
              { id: "before", label: "Before" },
              { id: "after", label: "Potential After" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setFocusView(mode.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-ring ${
                focusView === mode.id
                  ? "bg-[#0a1d3a] text-white"
                  : "text-slate-600 hover:text-[#0a1d3a]"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-6 ${
          focusView === "both" ? "lg:grid-cols-2" : "max-w-3xl"
        }`}
      >
        {/* BEFORE PK-TANK */}
        {(focusView === "both" || focusView === "before") && (
          <div className="rounded-3xl border border-slate-200 bg-[#f7f9fc] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  <Shuffle className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0a1d3a]">
                    Before PK-TANK
                  </h3>
                  <p className="text-xs text-slate-500">
                    Common manual &amp; fragmented setup
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                High Friction
              </span>
            </div>

            {/* Mini Visual: Fragmented Nodes */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/80 px-3 py-3 text-[11px] font-medium text-slate-600">
              <span className="rounded-md bg-slate-100 px-2 py-1">Sheet v3_final</span>
              <span className="text-slate-400">⇄</span>
              <span className="rounded-md bg-slate-100 px-2 py-1">Chat Threads</span>
              <span className="text-slate-400">?</span>
              <span className="rounded-md bg-slate-100 px-2 py-1">Paper Slips</span>
              <span className="text-slate-400">⇄</span>
              <span className="rounded-md bg-slate-100 px-2 py-1">Manual Tally</span>
            </div>

            <ul className="mt-5 space-y-3.5">
              {BEFORE_ITEMS.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#0a1d3a]">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* POTENTIAL AFTER PK-TANK */}
        {(focusView === "both" || focusView === "after") && (
          <div className="rounded-3xl border-2 border-[#0d9488]/40 bg-white p-6 sm:p-7 shadow-sm">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#eef3f9]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0fdfa] text-[#0f766e]">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0a1d3a]">
                    Potential Workflow With PK-TANK
                  </h3>
                  <p className="text-xs text-[#0f766e] font-medium">
                    After implementing a suitable digital solution
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#f0fdfa] border border-[#99f6e4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0f766e]">
                Structured Flow
              </span>
            </div>

            {/* Mini Visual: Unified Connected Flow */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#99f6e4] bg-[#f0fdfa]/70 px-3 py-3 text-[11px] font-semibold text-[#0f766e]">
              <span className="rounded-md bg-white border border-[#ccfbf1] px-2.5 py-1">
                Intake
              </span>
              <span>→</span>
              <span className="rounded-md bg-[#0a1d3a] text-white px-2.5 py-1">
                Role Approval
              </span>
              <span>→</span>
              <span className="rounded-md bg-white border border-[#ccfbf1] px-2.5 py-1">
                Live Status
              </span>
              <span>→</span>
              <span className="rounded-md bg-white border border-[#ccfbf1] px-2.5 py-1">
                Reports
              </span>
            </div>

            <ul className="mt-5 space-y-3.5">
              {AFTER_ITEMS.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#0d9488] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#0a1d3a]">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Transparent Illustrative Disclaimer + CTA */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[#dce5f0] bg-white px-5 py-4">
        <p className="flex items-start gap-2 text-xs text-slate-600 max-w-2xl">
          <Info className="h-4 w-4 text-[#1d5fff] shrink-0 mt-0.5" />
          <span>
            <strong>Illustrative comparison:</strong> Actual operational
            improvements depend on your chosen scope, existing data quality, and
            team adoption — results are not guaranteed.
          </span>
        </p>
        <Link
          href="/consultation"
          className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-[#1d5fff] hover:text-[#1448d6]"
        >
          Review your current workflow
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
