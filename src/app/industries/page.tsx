import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Building2, Wifi, Briefcase } from "lucide-react";
import { INDUSTRIES } from "@/content/industries";

export const metadata: Metadata = publicPageMetadata({
  title: "Industry Solutions — IT Service Centers, ISPs & SMEs",
  description:
    "Focused technology and workflow solutions for IT service centers, Internet Service Providers (ISPs), and small and medium businesses.",
  alternates: { canonical: "/industries" },
});

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "it-service-centers": Building2,
  "internet-service-providers": Wifi,
  "small-and-medium-businesses": Briefcase,
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-navy-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
            Industry Solutions
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            Solutions Shaped Around Real Operational Environments
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl">
            Different businesses hit different workflow walls. Explore how
            PK-TANK applies support systems, workflow automation, and web
            engineering to three core sectors.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {INDUSTRIES.map((industry) => {
            const Icon = ICONS[industry.slug] || Building2;
            return (
              <article
                key={industry.slug}
                className="flex flex-col rounded-2xl border border-[#dbe4f0] bg-white p-6 sm:p-7 shadow-sm hover:border-[#1d5fff] transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f0fdfa] text-[#0f766e]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {industry.badge}
                  </span>
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#0a1d3a]">
                  {industry.title}
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {industry.summary}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[#eef2f7] pt-4 text-xs text-slate-700 flex-1">
                  {industry.painPoints.map((p) => (
                    <li key={p.title} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#1d5fff] shrink-0" />
                      <span>{p.title}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0a1d3a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d5fff] transition-colors"
                >
                  Explore {industry.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
