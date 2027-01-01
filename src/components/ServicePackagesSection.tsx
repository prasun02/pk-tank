import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Users,
  LifeBuoy,
  Play,
  ShieldAlert,
} from "lucide-react";
import { SITE_CONFIG } from "@/content/site";

export function ServicePackagesSection({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div id="packages" className="scroll-mt-24">
      <div className="max-w-2xl mb-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef4ff] border border-[#dbe7ff] px-3 py-1 text-xs font-semibold text-[#1448d6]">
          Structured Service Packages
        </span>
        <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0a1d3a]">
          Clear Offers With Defined Scope, Deliverables &amp; Support
        </h2>
        <p className="mt-2.5 text-base text-slate-600">
          Every package clearly states who it is for, what is included, scope
          boundaries, and how to begin — with zero hidden enterprise lock-in.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {SITE_CONFIG.servicePackages.map((pkg) => (
          <article
            key={pkg.id}
            className={`flex flex-col rounded-3xl border bg-white p-6 sm:p-7 transition-all ${
              pkg.highlight
                ? "border-[#1d5fff] shadow-lg ring-1 ring-[#1d5fff]/15"
                : "border-[#dce5f0] shadow-sm"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold tracking-wider text-[#0f766e]">
                {pkg.badge}
              </span>
              {pkg.highlight && (
                <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11px] font-bold text-[#1448d6]">
                  Recommended starting point
                </span>
              )}
            </div>

            <h3 className="mt-2 text-2xl font-extrabold text-[#0a1d3a]">
              {pkg.name}
            </h3>
            <p className="mt-2 text-base font-bold text-[#1d5fff]">
              {pkg.startingPrice}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              {pkg.priceNote}
            </p>

            {/* Who It Is For & Business Problem */}
            <div className="mt-5 space-y-3 rounded-2xl bg-[#f7f9fc] border border-[#eef3f9] p-4 text-xs">
              <div>
                <p className="font-bold text-[#0a1d3a] flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#1d5fff]" />
                  Who it is for
                </p>
                <p className="mt-1 text-slate-600 leading-relaxed">
                  {pkg.whoItIsFor}
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#dce5f0]">
                <p className="font-bold text-[#0a1d3a]">
                  Business problem solved
                </p>
                <p className="mt-1 text-slate-600 leading-relaxed">
                  {pkg.businessProblem}
                </p>
              </div>
            </div>

            {/* Expected Deliverables */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Expected Deliverables
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {pkg.expectedDeliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Features Included */}
            <div className="mt-5 pt-4 border-t border-[#eef3f9]">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Features Included
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600">
                {pkg.featuresIncluded.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#1d5fff] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Scope Limitations & Support Options (Collapsible on compact homepage, expanded on /services) */}
            {compact ? (
              <details className="mt-5 rounded-xl border border-[#dce5f0] bg-[#f7f9fc] p-3.5 text-xs">
                <summary className="cursor-pointer font-bold text-[#0a1d3a]">
                  Scope limitations, support &amp; how to begin
                </summary>
                <div className="mt-3 space-y-3 text-slate-600">
                  <div>
                    <p className="font-bold text-[#0a1d3a] flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                      Scope limitations
                    </p>
                    <ul className="mt-1 space-y-1 list-disc pl-4">
                      {pkg.scopeLimitations.map((lim) => (
                        <li key={lim}>{lim}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold text-[#0a1d3a] flex items-center gap-1">
                      <LifeBuoy className="h-3.5 w-3.5 text-[#0d9488]" />
                      Support options
                    </p>
                    <p className="mt-1 leading-relaxed">{pkg.supportOptions}</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#0a1d3a] flex items-center gap-1">
                      <Play className="h-3.5 w-3.5 text-[#1d5fff]" />
                      How to begin
                    </p>
                    <p className="mt-1 leading-relaxed">{pkg.howToBegin}</p>
                  </div>
                </div>
              </details>
            ) : (
              <div className="mt-5 pt-4 border-t border-[#eef3f9] space-y-4 text-xs text-slate-600 flex-1">
                <div>
                  <p className="font-bold text-[#0a1d3a] flex items-center gap-1.5 mb-1.5">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                    Scope Limitations
                  </p>
                  <ul className="space-y-1 list-disc pl-4">
                    {pkg.scopeLimitations.map((lim) => (
                      <li key={lim}>{lim}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-[#0a1d3a] flex items-center gap-1.5 mb-1">
                    <LifeBuoy className="h-3.5 w-3.5 text-[#0d9488]" />
                    Support Options
                  </p>
                  <p className="leading-relaxed">{pkg.supportOptions}</p>
                </div>

                <div>
                  <p className="font-bold text-[#0a1d3a] flex items-center gap-1.5 mb-1">
                    <Play className="h-3.5 w-3.5 text-[#1d5fff]" />
                    How to Begin
                  </p>
                  <p className="leading-relaxed">{pkg.howToBegin}</p>
                </div>
              </div>
            )}

            {/* Action CTA */}
            <div className="mt-6 pt-4 border-t border-[#eef3f9]">
              <Link
                href={`/contact?service=${encodeURIComponent(pkg.serviceParam)}&budget=${encodeURIComponent(pkg.budgetParam)}&source=package:${pkg.id}`}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-ring ${
                  pkg.highlight
                    ? "bg-[#1d5fff] text-white hover:bg-[#1448d6]"
                    : "bg-[#0a1d3a] text-white hover:bg-[#1d5fff]"
                }`}
              >
                Start With {pkg.name}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Quote-Based Specialized Offers */}
      <div className="mt-8 rounded-2xl border border-[#dce5f0] bg-white p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-5">
          <div>
            <h3 className="text-base font-extrabold text-[#0a1d3a]">
              Custom-Quoted Specialized Engagements
            </h3>
            <p className="text-xs text-slate-600">
              Scoped transparently in BDT or USD after an initial requirements
              discussion.
            </p>
          </div>
          <Link
            href="/consultation"
            className="text-xs font-bold text-[#1d5fff] hover:underline"
          >
            Request a scoped estimate →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SITE_CONFIG.quoteBasedServices.map((item) => (
            <Link
              key={item.code}
              href={`/contact?service=${encodeURIComponent(item.serviceParam)}&source=custom-quote:${item.code}`}
              className="group rounded-xl border border-[#eef3f9] bg-[#f7f9fc] p-4 hover:border-[#1d5fff] hover:bg-white transition-all"
            >
              <span className="font-mono text-[11px] font-bold text-[#0f766e]">
                {item.code} · Custom Quote
              </span>
              <p className="mt-1 text-sm font-bold text-[#0a1d3a] group-hover:text-[#1d5fff]">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#f7f9fc] border border-[#dce5f0] p-3.5 text-xs text-slate-600">
          <ShieldAlert className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
          <p>
            <strong>Pricing Transparency:</strong> Starting BDT figures reflect
            verified baseline scopes. No fixed USD/BDT conversion rates are
            implied — select your preferred currency in the inquiry form and
            final investment is always confirmed in writing before work begins.
          </p>
        </div>
      </div>
    </div>
  );
}
