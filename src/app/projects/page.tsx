import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Info, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/content/projects";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";

export const metadata: Metadata = publicPageMetadata({
  title: "Projects & Case Studies — Verified Work Demonstrations",
  description:
    "Explore authentic PK-TANK prototypes, operational demonstrations, and verified engineering records across AI support systems, ERP/business workflows, and IT operations.",
  alternates: { canonical: "/projects" },
});

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-navy-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
            Portfolio &amp; Case Studies
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            Authentic Work, Honest Project Statuses
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Every entry below is labeled with its actual status — Prototype,
            Demonstration, or Previously Deployed — using authentic interface
            screenshots collected from verified sources.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsExplorer projects={PROJECTS} />

          {/* Public professional profile link */}
          <div className="mt-12 rounded-2xl border border-[#dbe4f0] bg-[#f6f8fb] p-6 sm:p-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3 max-w-2xl">
              <Info className="h-5 w-5 text-[#1d5fff] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-base font-bold text-[#0a1d3a]">
                  Explore the Engineer Behind PK-TANK
                </h2>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  PK-TANK highlights verified business-relevant case studies and
                  demonstrations. See Prasun Samadder&apos;s technical support experience, career history and professional qualifications without signing in.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/experience"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#c6d3e3] bg-white px-4 py-2.5 text-sm font-semibold text-[#0a1d3a] hover:border-[#1d5fff] hover:text-[#1d5fff]"
              >
                View Professional Profile
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1d5fff] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1448d6]"
              >
                Discuss a Similar System
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
