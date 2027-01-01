import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  BookOpen,
  UserCheck,
  Handshake,
  Building2,
  Wifi,
  Briefcase,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { INDUSTRIES } from "@/content/industries";
import { getHeroShowcaseProjects } from "@/content/projects";
import { INSIGHTS } from "@/content/insights";
import { PROFESSIONAL_PROFILE } from "@/content/profile";
import { HeroProjectShowcase } from "@/components/HeroProjectShowcase";
import { SolutionFinder } from "@/components/SolutionFinder";
import { InteractiveServiceShowcase } from "@/components/ServiceWorkflowDiagrams";
import { BeforeAfterComparison } from "@/components/BeforeAfterComparison";
import { EfficiencyCalculator } from "@/components/EfficiencyCalculator";
import { ServicePackagesSection } from "@/components/ServicePackagesSection";
import { PortfolioSpotlight } from "@/components/PortfolioSpotlight";
import { WorkflowDiagram } from "@/components/WorkflowDiagram";

export const metadata: Metadata = publicPageMetadata({
  title: `${SITE_CONFIG.brandName} | Simplify Your Business. Automate Your Work.`,
  description: SITE_CONFIG.heroSupportingText,
  alternates: { canonical: "/" },
});

const INDUSTRY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "it-service-centers": Building2,
  "internet-service-providers": Wifi,
  "small-and-medium-businesses": Briefcase,
};

export default function HomePage() {
  const heroProjects = getHeroShowcaseProjects();
  const featuredInsights = INSIGHTS.slice(0, 3);

  return (
    <>
      {/* 1. BRIGHT, OUTCOME-FOCUSED SAAS HERO + INTERACTIVE AUTHENTIC SHOWCASE */}
      <section className="bg-saas-hero home-hero-v6 border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Value Proposition */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#99f6e4] bg-[#f0fdfa] px-3.5 py-1.5 text-xs font-bold text-[#0f766e]">
                <Sparkles className="h-3.5 w-3.5" />
                {SITE_CONFIG.positioning}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0a1d3a] sm:text-[2.8rem] lg:text-[3.15rem] leading-[1.1]">
                Simplify Your Business.{" "}
                <span className="text-[#1d5fff]">Automate Your Work.</span>{" "}
                Grow with Technology.
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
                {SITE_CONFIG.heroSupportingText}
              </p>

              {/* Clear Primary + Secondary Contextual CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#solution-finder"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-[#1448d6] transition-colors focus-ring"
                >
                  Find Your Solution
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0a1d3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#10294e] transition-colors focus-ring"
                >
                  Discuss Your Project
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#c3d2e4] bg-white px-4 py-3 text-sm font-semibold text-[#0a1d3a] hover:border-[#1d5fff] hover:text-[#1d5fff] transition-colors focus-ring"
                >
                  Explore Relevant Work
                </Link>
              </div>

              {/* Outcome Trust Strip — Plain Language, Zero Fake Stats */}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488]" />
                  Clear scope &amp; practical deliverables
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488]" />
                  Remote collaboration
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488]" />
                  Documentation &amp; handover
                </span>
              </div>

              {/* Subtle Separate Recruiter Pathway */}
              <div className="mt-6 pt-5 border-t border-[#dce5f0] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
                <span>Recruiting for a remote technical role?</span>
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-1 font-bold text-[#0f766e] hover:text-[#1d5fff]"
                >
                  View Professional Profile
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Interactive Product Showcase */}
            <div className="lg:col-span-6">
              <HeroProjectShowcase projects={heroProjects} theme="light" />
            </div>
          </div>
        </div>
      </section>

      <PortfolioSpotlight />

      {/* 2. INTERACTIVE SOLUTION FINDER */}
      <section className="home-band-blue py-14 sm:py-18 border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SolutionFinder />
        </div>
      </section>

      {/* 3. GRAPHICAL SERVICE EXPLANATIONS (5 ORIGINAL VISUAL WORKFLOWS) */}
      <section className="home-band-mint py-14 sm:py-18 border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef4ff] border border-[#dbe7ff] px-3 py-1 text-xs font-semibold text-[#1448d6]">
                How Each Service Works Visually
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#0a1d3a]">
                Clear Systems, Explained Without Technical Jargon
              </h2>
              <p className="mt-2.5 text-base text-slate-600">
                Switch between our core service areas to see how messy manual
                steps turn into calm, connected workflows.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1d5fff] hover:text-[#1448d6]"
            >
              Compare all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <InteractiveServiceShowcase />

          {/* Compact Industry Quick-Links */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {INDUSTRIES.map((industry) => {
              const Icon = INDUSTRY_ICONS[industry.slug] || Building2;
              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#dce5f0] bg-[#f7f9fc] px-5 py-4 hover:border-[#0d9488] hover:bg-white transition-all"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0fdfa] text-[#0f766e]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm font-bold text-[#0a1d3a] group-hover:text-[#1d5fff]">
                        {industry.title}
                      </span>
                      <span className="block text-xs text-slate-500 truncate">
                        Tailored operational guide
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#1d5fff] shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BEFORE & AFTER WORKFLOW VISUALIZATION */}
      <section className="home-band-blue py-14 sm:py-18 border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BeforeAfterComparison />
        </div>
      </section>

      {/* 5. INTERACTIVE BUSINESS EFFICIENCY CALCULATOR */}
      <section className="home-band-lavender py-14 sm:py-18 border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EfficiencyCalculator />
        </div>
      </section>

      {/* 6. STRUCTURED SERVICE PACKAGES */}
      <section className="py-16 sm:py-20 bg-[#f7f9fc] border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicePackagesSection compact />
        </div>
      </section>

      {/* 7. HOW WE WORK & WHY PK-TANK (CONCISE, HIGH-TRUST) */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                  Delivery Discipline
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0a1d3a]">
                  Five Clear Steps From Discussion to Working System
                </h2>
              </div>
              <Link
                href="/consultation"
                className="text-sm font-bold text-[#1d5fff] hover:underline"
              >
                Request a Demo / Workflow Review →
              </Link>
            </div>
            <WorkflowDiagram />
          </div>

          {/* Founder Credibility + Insights Split */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Founder & Practical Principles */}
            <div className="lg:col-span-6 rounded-3xl border border-[#dce5f0] bg-[#f7f9fc] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0a1d3a] font-bold text-white text-base">
                    {PROFESSIONAL_PROFILE.initials}
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                      Led by Real Engineering Experience
                    </p>
                    <h3 className="text-lg font-extrabold text-[#0a1d3a]">
                      {PROFESSIONAL_PROFILE.fullName} · Founder, PK-TANK
                    </h3>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  {PROFESSIONAL_PROFILE.summary}
                </p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SITE_CONFIG.workingPrinciples.map((p) => (
                    <div
                      key={p.number}
                      className="rounded-xl border border-[#dce5f0] bg-white p-3.5"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#1d5fff]">
                        {p.number}
                      </span>
                      <p className="text-xs font-bold text-[#0a1d3a] mt-0.5">
                        {p.title}
                      </p>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-[#dce5f0] flex flex-wrap gap-3">
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0a1d3a] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1d5fff]"
                >
                  <UserCheck className="h-4 w-4 text-[#2dd4bf]" />
                  View Professional Profile
                </Link>
                <a
                  href="/documents/prasun-samadder-cv.pdf"
                  download
                  className="inline-flex items-center gap-1 rounded-xl border border-[#c3d2e4] bg-white px-4 py-2.5 text-xs font-semibold text-[#0a1d3a] hover:border-[#1d5fff]"
                >
                  Download CV
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Practical Guides Preview */}
            <div className="lg:col-span-6 rounded-3xl border border-[#dce5f0] bg-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                      Insights &amp; Guides
                    </p>
                    <h3 className="text-lg font-extrabold text-[#0a1d3a]">
                      Practical Reading Before You Build
                    </h3>
                  </div>
                  <Link
                    href="/insights"
                    className="text-xs font-bold text-[#1d5fff] hover:underline"
                  >
                    All {INSIGHTS.length} guides →
                  </Link>
                </div>

                <div className="divide-y divide-[#eef3f9]">
                  {featuredInsights.map((article) => (
                    <article key={article.slug} className="py-4 first:pt-1">
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="font-semibold text-[#0f766e]">
                          {article.category}
                        </span>
                        <span>{article.readTime}</span>
                      </div>
                      <h4 className="mt-1 text-sm font-bold text-[#0a1d3a]">
                        <Link
                          href={`/insights/${article.slug}`}
                          className="hover:text-[#1d5fff] transition-colors"
                        >
                          {article.title}
                        </Link>
                      </h4>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                        {article.excerpt}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#eef3f9] flex items-center justify-between">
                <span className="text-xs text-slate-500 inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-[#0d9488]" />
                  Written for business &amp; IT leads
                </span>
                <Link
                  href="/insights"
                  className="text-xs font-bold text-[#1d5fff] hover:underline"
                >
                  Browse Knowledge Center →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CONVERSION PANEL (BUSINESS + SUPPORT + RECRUITER + PARTNER) */}
      <section className="bg-navy-grid py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-white/15 bg-[#0a1d3a]/85 p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
                Start with a short inquiry
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
                Ready to Simplify a Bottleneck in Your Business?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                Start with a simple 2-step inquiry — tell us what slows your
                team down today and we will respond with clear, practical next
                steps.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1448d6]"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/consultation"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0a1d3a] hover:bg-[#eef4ff]"
                >
                  Request a Demo
                </Link>
                <Link
                  href="/contact?service=Technical%20Support%20Systems"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Contact Technical Support
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="flex-1 rounded-3xl border border-white/15 bg-white/[0.04] p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
                  For Recruiters &amp; Remote Teams
                </p>
                <h3 className="mt-2 text-lg font-bold text-white">
                  Evaluating Prasun Samadder for a Remote Role?
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-300">
                  Review targeted career tracks, technical skills, and verified
                  work evidence tailored to international remote teams.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Link
                    href="/experience"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#0a1d3a] hover:bg-[#eef4ff]"
                  >
                    View Professional Profile
                  </Link>
                  <Link
                    href="/contact?type=recruiter"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Remote Role Inquiry
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-white flex items-center gap-2">
                    <Handshake className="h-4 w-4 text-[#2dd4bf]" />
                    Referral &amp; Professional Partnerships
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Collaborate cleanly on client workflow or web needs.
                  </p>
                </div>
                <Link
                  href="/partners"
                  className="shrink-0 rounded-xl border border-[#2dd4bf]/40 px-3.5 py-2 text-xs font-semibold text-[#2dd4bf] hover:bg-[#14b8a6]/15"
                >
                  Discuss a Referral
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
