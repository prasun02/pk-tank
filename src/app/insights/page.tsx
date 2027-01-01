import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, ArrowRight, Clock } from "lucide-react";
import { INSIGHTS } from "@/content/insights";

export const metadata: Metadata = publicPageMetadata({
  title: "Insights & Knowledge Center — Technical Support, Workflows & Web Guides",
  description:
    "Original, practical guides from PK-TANK on improving technical support, replacing manual approval workflows, RMA tracking, AI assistance, ISP reporting, and corporate website planning.",
  alternates: { canonical: "/insights" },
});

export default function InsightsPage() {
  return (
    <>
      <section className="bg-navy-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
            Knowledge Center
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            Practical Technology &amp; Operations Insights
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Grounded guides written for business owners, service managers, ISP
            leads, and technical support teams — focused on practical execution
            without fabricated hype.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INSIGHTS.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col rounded-2xl border border-[#dbe4f0] bg-white p-6 shadow-sm hover:border-[#1d5fff] hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-[#f0fdfa] border border-[#99f6e4] px-2.5 py-0.5 font-semibold text-[#0f766e]">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-bold text-[#0a1d3a] leading-snug group-hover:text-[#1d5fff] transition-colors">
                  <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  {article.excerpt}
                </p>

                <div className="mt-5 pt-4 border-t border-[#eef2f7] flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {article.publishedAt}
                  </span>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d5fff]"
                  >
                    <BookOpen className="h-4 w-4" />
                    Read Guide
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#f6f8fb] border border-[#dbe4f0] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold text-[#0a1d3a]">
                Facing One of These Bottlenecks Right Now?
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 max-w-xl">
                Describe your current process and we can outline practical ways
                to organize workflows, support documentation, or web systems.
              </p>
            </div>
            <Link
              href="/consultation"
              className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#0a1d3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d5fff] transition-colors"
            >
              Request Workflow Review
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
