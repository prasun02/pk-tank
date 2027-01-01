import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Users,
  PackageCheck,
  Info,
  HelpCircle,
} from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/content/services";
import { PROJECTS } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { WorkflowDiagram } from "@/components/WorkflowDiagram";
import {
  ServiceWorkflowDiagram,
  type ServiceDiagramKey,
} from "@/components/ServiceWorkflowDiagrams";
import { SITE_CONFIG } from "@/content/site";

const SERVICE_DIAGRAM_MAP: Record<string, ServiceDiagramKey> = {
  "technical-support-systems": "technical-support",
  "business-workflow-automation": "workflow-automation",
  "corporate-website-development": "corporate-website",
  "ai-it-operations-support": "it-operations",
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${SITE_CONFIG.primarySiteUrl}/services/${service.slug}`,
      images: [SITE_CONFIG.ogImage],
    },
    twitter: { card: "summary_large_image", title: service.seoTitle, description: service.seoDescription, images: [SITE_CONFIG.ogImage] },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = service.relatedProjectSlugs
    .map((ps) => PROJECTS.find((p) => p.slug === ps))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.primarySiteUrl,
    },
    areaServed: SITE_CONFIG.areaServed,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero */}
      <section className="bg-navy-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-4">
            <Link href="/services" className="hover:text-white">
              Services
            </Link>
            <span>/</span>
            <span className="font-mono text-[#2dd4bf]">{service.code}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            {service.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {service.summary}
          </p>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/15 bg-white/5 p-4 max-w-2xl text-xs sm:text-sm text-slate-200">
            <Info className="h-4 w-4 text-[#2dd4bf] shrink-0 mt-0.5" />
            <span>{service.deliveryModeNote}</span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/contact?service=${encodeURIComponent(service.inquiryService)}&source=/services/${service.slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1448d6]"
            >
              Discuss Your Requirements
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              View Authentic Work
            </Link>
          </div>
        </div>
      </section>

      {/* Graphical Service Workflow Explanation */}
      <section className="py-12 bg-[#f7f9fc] border-b border-[#dce5f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServiceWorkflowDiagram
            type={SERVICE_DIAGRAM_MAP[service.slug] ?? "workflow-automation"}
          />
        </div>
      </section>

      {/* Target Customers & Common Problems */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-[#dbe4f0] bg-[#f6f8fb] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-4">
              <Users className="h-5 w-5 text-[#1d5fff]" />
              <h2 className="text-lg font-bold text-[#0a1d3a]">
                Who This Service Is Built For
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              {service.targetCustomers.map((customer) => (
                <li key={customer} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                  <span>{customer}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-[#dbe4f0]">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Why it matters
              </p>
              <p className="mt-1.5 text-sm text-[#0a1d3a] leading-relaxed">
                {service.whyItMatters}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#dbe4f0] bg-white p-6 sm:p-7 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <AlertCircle className="h-5 w-5 text-[#1d5fff]" />
              <h2 className="text-lg font-bold text-[#0a1d3a]">
                Common Customer Problems Addressed
              </h2>
            </div>
            <ul className="space-y-3.5 text-sm text-slate-700">
              {service.commonProblems.map((prob) => (
                <li
                  key={prob}
                  className="flex items-start gap-3 rounded-xl bg-[#f6f8fb] p-3.5 border border-[#eef2f7]"
                >
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#1d5fff] shrink-0" />
                  <span className="leading-relaxed">{prob}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Practical Solutions & Expected Deliverables */}
      <section className="py-14 sm:py-16 bg-[#f6f8fb] border-y border-[#dbe4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#dbe4f0] bg-white p-6 sm:p-7">
            <h2 className="text-xl font-bold text-[#0a1d3a] mb-4">
              Practical Solutions Included
            </h2>
            <ul className="space-y-3 text-sm text-slate-700">
              {service.solutions.map((sol) => (
                <li key={sol} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{sol}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#dbe4f0] bg-white p-6 sm:p-7">
            <div className="flex items-center gap-2 mb-4">
              <PackageCheck className="h-5 w-5 text-[#0d9488]" />
              <h2 className="text-xl font-bold text-[#0a1d3a]">
                Expected Deliverables
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              {service.deliverables.map((del) => (
                <li
                  key={del}
                  className="flex items-start gap-2.5 rounded-lg bg-[#f6f8fb] p-3 border border-[#eef2f7]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#1d5fff] shrink-0 mt-0.5" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Relevant Real Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-14 sm:py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
                  Relevant Proof
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#0a1d3a]">
                  Related Authentic Projects &amp; Demonstrations
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-sm font-semibold text-[#1d5fff] hover:underline"
              >
                View all projects →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Engagement Process */}
      <section className="py-14 sm:py-16 bg-[#f6f8fb] border-y border-[#dbe4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0a1d3a] mb-8">
            How We Deliver {service.title}
          </h2>
          <WorkflowDiagram />
        </div>
      </section>

      {/* FAQs */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="h-5 w-5 text-[#1d5fff]" />
            <h2 className="text-2xl font-bold text-[#0a1d3a]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[#dbe4f0] bg-[#f6f8fb] p-5"
              >
                <summary className="cursor-pointer list-none font-bold text-[#0a1d3a] flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-[#1d5fff] font-mono text-lg group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-12 rounded-2xl bg-[#0a1d3a] p-7 sm:p-9 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">
                Ready to Discuss {service.shortTitle}?
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 max-w-lg">
                Share your current workflow or technical challenge and we will
                outline practical next steps without sales pressure.
              </p>
            </div>
            <Link
              href={`/contact?service=${encodeURIComponent(service.inquiryService)}&source=/services/${service.slug}`}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1448d6]"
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
