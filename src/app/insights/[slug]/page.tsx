import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock, Calendar } from "lucide-react";
import { INSIGHTS, getInsightBySlug } from "@/content/insights";
import { SERVICES } from "@/content/services";
import { PROJECTS } from "@/content/projects";
import { SITE_CONFIG } from "@/content/site";

export function generateStaticParams() {
  return INSIGHTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE_CONFIG.primarySiteUrl}/insights/${article.slug}`,
      title: article.seoTitle,
      description: article.seoDescription,
      publishedTime: article.publishedAt,
      authors: [SITE_CONFIG.founder.name],
      images: [SITE_CONFIG.ogImage],
    },
    twitter: { card: "summary_large_image", title: article.seoTitle, description: article.seoDescription, images: [SITE_CONFIG.ogImage] },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const relatedServices = article.relatedServiceSlugs
    .map((s) => SERVICES.find((svc) => svc.slug === s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedProjects = article.relatedProjectSlugs
    .map((p) => PROJECTS.find((proj) => proj.slug === p))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.founder.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.primarySiteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <section className="bg-navy-grid text-white py-14 sm:py-18 border-b border-white/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-4">
            <Link href="/insights" className="hover:text-white">
              Insights
            </Link>
            <span>/</span>
            <span className="text-[#2dd4bf]">{article.category}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#2dd4bf]" />
              Published {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#2dd4bf]" />
              {article.readTime}
            </span>
            <span>By {SITE_CONFIG.founder.name} · PK-TANK</span>
          </div>
        </div>
      </section>

      <article className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Key Takeaways */}
          <div className="rounded-2xl border border-[#ccfbf1] bg-[#f0fdfa] p-6 mb-10">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0f766e] mb-3">
              Key Practical Takeaways
            </h2>
            <ul className="space-y-2.5 text-sm text-[#0a1d3a]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Body Sections */}
          <div className="space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0a1d3a]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3.5 text-base leading-relaxed text-slate-700">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-xl border border-[#dbe4f0] bg-[#f6f8fb] p-5">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#1d5fff] shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Related Services & Case Studies */}
          <div className="mt-14 pt-10 border-t border-[#dbe4f0] grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#dbe4f0] bg-[#f6f8fb] p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Related PK-TANK Services
              </h3>
              <ul className="space-y-2.5">
                {relatedServices.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="text-sm font-bold text-[#0a1d3a] hover:text-[#1d5fff] flex items-center justify-between"
                    >
                      <span>{svc.title}</span>
                      <ArrowRight className="h-4 w-4 text-[#1d5fff]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#dbe4f0] bg-[#f6f8fb] p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Related Authentic Case Studies
              </h3>
              <ul className="space-y-2.5">
                {relatedProjects.map((proj) => (
                  <li key={proj.slug}>
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="text-sm font-bold text-[#0a1d3a] hover:text-[#1d5fff] flex items-center justify-between"
                    >
                      <span>{proj.title}</span>
                      <ArrowRight className="h-4 w-4 text-[#0d9488]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Inquiry CTA */}
          <div className="mt-10 rounded-2xl bg-[#0a1d3a] p-7 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <h3 className="text-lg font-bold">
                Want to Apply These Practices to Your Team?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Describe your workflow or support challenge and start a focused
                discussion.
              </p>
            </div>
            <Link
              href={`/contact?source=/insights/${article.slug}`}
              className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1448d6]"
            >
              Discuss Your Requirements
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
