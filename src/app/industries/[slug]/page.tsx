import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, AlertTriangle, CheckCircle2 } from "lucide-react";
import { INDUSTRIES, getIndustryBySlug } from "@/content/industries";
import { SERVICES } from "@/content/services";
import { PROJECTS } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return publicPageMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    alternates: { canonical: `/industries/${industry.slug}` },
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const relatedServices = industry.recommendedServiceSlugs
    .map((s) => SERVICES.find((svc) => svc.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedProjects = industry.relevantProjectSlugs
    .map((p) => PROJECTS.find((proj) => proj.slug === p))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="bg-navy-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-slate-300 mb-4">
            <Link href="/industries" className="hover:text-white">
              Industries
            </Link>
            <span>/</span>
            <span className="font-mono text-[#2dd4bf]">{industry.title}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-4xl">
            {industry.headline}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {industry.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/contact?service=${encodeURIComponent(industry.defaultInquiryService)}&source=/industries/${industry.slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1448d6]"
            >
              Discuss Your Requirements
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Request Workflow Review
            </Link>
          </div>
        </div>
      </section>

      {/* Pain Points vs Practical Solutions */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Common Operational Challenges
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#0a1d3a] mb-6">
              Where {industry.title} Lose Time &amp; Visibility
            </h2>
            <div className="space-y-4">
              {industry.painPoints.map((point) => (
                <div
                  key={point.title}
                  className="rounded-xl border border-[#dbe4f0] bg-[#f6f8fb] p-5"
                >
                  <h3 className="text-sm font-bold text-[#0a1d3a] flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-[#1d5fff] shrink-0" />
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
              Practical Technology Approach
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#0a1d3a] mb-6">
              What PK-TANK Builds &amp; Organizes
            </h2>
            <div className="space-y-4">
              {industry.practicalSolutions.map((sol) => (
                <div
                  key={sol.title}
                  className="rounded-xl border border-[#ccfbf1] bg-[#f0fdfa]/70 p-5"
                >
                  <h3 className="text-sm font-bold text-[#0a1d3a] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0" />
                    {sol.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {sol.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Relevant Services */}
      <section className="py-14 bg-[#f6f8fb] border-y border-[#dbe4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0a1d3a] mb-6">
            Recommended Services for {industry.title}
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group rounded-xl border border-[#dbe4f0] bg-white p-5 hover:border-[#1d5fff] transition-colors"
              >
                <span className="font-mono text-xs font-bold text-[#0d9488]">
                  {svc.code}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#0a1d3a] group-hover:text-[#1d5fff]">
                  {svc.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600">
                  {svc.tagline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Authentic Projects */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0a1d3a] mb-8">
            Authentic Project Evidence
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#0a1d3a] p-7 sm:p-9 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">
                Want to Streamline Your {industry.title.replace(/s$/, "")}{" "}
                Operations?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 max-w-xl">
                Share the workflow bottleneck causing the most friction today
                and let us discuss a practical first milestone.
              </p>
            </div>
            <Link
              href={`/contact?service=${encodeURIComponent(industry.defaultInquiryService)}&source=/industries/${industry.slug}`}
              className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1448d6]"
            >
              Discuss Your Requirements
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
