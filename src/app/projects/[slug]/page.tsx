import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
  PlayCircle,
  Wrench,
  BookOpen,
} from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/content/projects";
import { SITE_CONFIG } from "@/content/site";
import { StatusBadge } from "@/components/StatusBadge";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { BandwidthWorkflow } from "@/components/PortfolioSpotlight";
import { ProjectCard } from "@/components/ProjectCard";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const ogImage = project.screenshots[0]?.src || SITE_CONFIG.ogImage;

  return {
    title: `${project.title} — Case Study (${project.status})`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | PK-TANK Case Study`,
      description: project.summary,
      url: `${SITE_CONFIG.primarySiteUrl}/projects/${project.slug}`,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.summary, images: [ogImage] },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = project.relatedSlugs
    .map((s) => PROJECTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      {/* Case Study Header */}
      <section className="bg-navy-grid text-white py-14 sm:py-18 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-4">
            <Link href="/projects" className="hover:text-white">
              Projects
            </Link>
            <span>/</span>
            <span className="text-[#2dd4bf]">{project.category}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <StatusBadge status={project.status} variant="dark" />
            <Link
              href={`/services/${project.serviceSlug}`}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-xs font-medium text-slate-200 hover:bg-white/10"
            >
              Service: {project.serviceCategory}
            </Link>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={`/contact?service=${encodeURIComponent(project.serviceCategory === "Technical Support Systems" ? "Technical Support Systems" : project.serviceCategory === "Business Workflow & Automation" ? "Business Workflow Automation" : project.serviceCategory === "Corporate Website Development" ? "Website Development" : "IT Operations Support")}&source=/projects/${project.slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d5fff] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1448d6]"
            >
              Discuss a Similar Solution
              <ArrowRight className="h-4 w-4" />
            </Link>
            {project.slug === "pk-tank-business-website" && (
              <Link href="/" className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">Explore this website <ExternalLink className="h-4 w-4" /></Link>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Live Site
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Repository
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Authentic Screenshots Gallery */}
      {project.screenshots.length > 0 && (
        <section className="py-12 bg-[#f6f8fb] border-b border-[#dbe4f0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#0a1d3a]">
                  Authentic Application Screenshots
                </h2>
                <p className="text-xs text-slate-600">
                  Click any screen to inspect full-resolution details in the
                  interactive viewer.
                </p>
              </div>
              {project.verifiedSource ? <a
                href={project.verifiedSource}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1d5fff] hover:underline"
              >
                Verified reference source
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a> : <span className="text-xs text-slate-600 max-w-sm">{project.evidenceNote}</span>}
            </div>
            <ScreenshotGallery
              screenshots={project.screenshots}
              projectTitle={project.title}
            />
          </div>
        </section>
      )}

      {project.slug === "tmt-erp" && <section className="bg-[#f6f8fb] pb-10"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><BandwidthWorkflow/></div></section>}

      {/* Structured Case Study Content (All 12 Required Elements) */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Narrative Column */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#0a1d3a]">
                1. Project Overview
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
                {project.overview}
              </p>
            </div>

            <div className="rounded-2xl border border-[#dbe4f0] bg-[#f6f8fb] p-6">
              <h2 className="text-lg font-bold text-[#0a1d3a] flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-[#1d5fff]" />
                2. Business Problem
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
                {project.businessProblem}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#0a1d3a]">
                3. Actual Role &amp; Responsibilities
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
                {project.roleAndResponsibilities}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#0a1d3a]">
                4. Solution Approach
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
                {project.solutionApproach}
              </p>
            </div>

            {/* System Workflow Visualization */}
            <div>
              <h2 className="text-xl font-bold text-[#0a1d3a] mb-4">
                5. System Workflow
              </h2>
              <ol className="space-y-3">
                {project.systemWorkflow.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-start gap-3.5 rounded-xl border border-[#dbe4f0] bg-[#f6f8fb] p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0a1d3a] font-mono text-xs font-bold text-white">
                      0{index + 1}
                    </span>
                    <span className="text-sm text-slate-700 leading-relaxed pt-0.5">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Implemented or Demonstrated Features */}
            <div>
              <h2 className="text-xl font-bold text-[#0a1d3a] mb-4">
                6. Implemented &amp; Demonstrated Features
              </h2>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-[#eef2f7] bg-white p-3.5 text-sm text-slate-700 shadow-xs"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Demo Video Section (Renders automatically when demoVideoUrl is set) */}
            {project.demoVideoUrl && (
              <div className="rounded-2xl border border-[#dbe4f0] bg-[#0a1d3a] p-6 text-white">
                <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
                  <PlayCircle className="h-5 w-5 text-[#2dd4bf]" />
                  Demonstration Video
                </h2>
                {project.demoVideoUrl.endsWith(".mp4") ? (
                  <video
                    controls
                    preload="metadata"
                    className="w-full rounded-xl bg-black"
                    src={project.demoVideoUrl}
                  />
                ) : (
                  <a
                    href={project.demoVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1d5fff] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1448d6]"
                  >
                    Watch Demonstration Video
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}

            {/* Challenges & Lessons Learned */}
            <div>
              <h2 className="text-xl font-bold text-[#0a1d3a] mb-3">
                7. Challenges &amp; Practical Lessons Learned
              </h2>
              <ul className="space-y-3">
                {project.challengesAndLessons.map((lesson) => (
                  <li
                    key={lesson}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed"
                  >
                    <BookOpen className="h-4 w-4 text-[#1d5fff] shrink-0 mt-1" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Potential Customized Implementation Outcomes */}
            <div className="rounded-2xl border border-[#99f6e4] bg-[#f0fdfa]/75 p-6">
              <h2 className="text-lg font-extrabold text-[#0a1d3a] mb-2">
                8. What Similar Businesses Could Achieve With a Customized
                Implementation
              </h2>
              <p className="text-xs text-slate-600 mb-4">
                Illustrative operational improvements achievable when adapting
                this workflow pattern to your team&apos;s real roles and data
                (actual outcomes depend on scope and adoption; prototypes are
                not presented as live commercial metrics):
              </p>
              <ul className="space-y-2.5">
                {project.potentialCustomOutcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm text-[#0a1d3a]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar Metadata */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#dbe4f0] bg-[#f6f8fb] p-6 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Actual Project Status
                </p>
                <div className="mt-2">
                  <StatusBadge status={project.status} />
                </div>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {project.qualitativeOutcome}
                </p>
              </div>

              <div className="pt-4 border-t border-[#dbe4f0]">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Wrench className="h-3.5 w-3.5 text-[#0d9488]" />
                  Technologies &amp; Approach
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#dbe4f0] bg-white px-2.5 py-1 text-xs font-semibold text-[#0a1d3a]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#dbe4f0]">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Evidence &amp; project reference
                </p>
                {project.verifiedSource ? <a
                  href={project.verifiedSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1d5fff] hover:underline break-all"
                >
                  {project.verifiedSource}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a> : <p className="mt-2 text-xs leading-relaxed text-slate-600">{project.evidenceNote}</p>}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0a1d3a] p-6 text-white space-y-3">
              <h3 className="text-base font-bold">
                Need a Tailored Version of This Workflow?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Every organization has unique roles, approval rules, and
                reporting needs. Request a guided walkthrough or discuss a
                customized Phase-1 scope.
              </p>
              <Link
                href={`/contact?service=${encodeURIComponent(project.serviceCategory === "Technical Support Systems" ? "Technical Support Systems" : project.serviceCategory === "Business Workflow & Automation" ? "Business Workflow Automation" : project.serviceCategory === "Corporate Website Development" ? "Website Development" : "IT Operations Support")}&source=/projects/${project.slug}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d5fff] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1448d6]"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/consultation?source=demo-request:${project.slug}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
              >
                Request a Demo Walkthrough
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="py-14 bg-[#f6f8fb] border-t border-[#dbe4f0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#0a1d3a] mb-6">
              Related Projects &amp; Case Studies
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
