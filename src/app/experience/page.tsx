import { publicPageMetadata } from "@/lib/seo";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  CheckCircle2,
  Briefcase,
  Award,
  Globe2,
  Info,
  Mail,
} from "lucide-react";
import { PROFESSIONAL_PROFILE } from "@/content/profile";
import { PortfolioSpotlight } from "@/components/PortfolioSpotlight";
import { CareerTrackSelector } from "@/components/CareerTrackSelector";

export const metadata: Metadata = publicPageMetadata({
  title:
    "Professional Profile & Remote Career Experience — Prasun Samadder",
  description:
    "Explore Prasun Samadder's remote career tracks across Technical Support Engineering, SaaS/Application Support, IT Operations, Business Automation & AI, Project Coordination, and Web Development.",
  alternates: { canonical: "/experience" },
});

function hasLocalCvFile(cvPath: string): boolean {
  if (!cvPath) return false;
  const fullPath = path.join(process.cwd(), "public", cvPath.replace(/^\//, ""));
  return fs.existsSync(fullPath);
}

export default function ExperiencePage() {
  const cvReady = hasLocalCvFile(PROFESSIONAL_PROFILE.cvDocumentPath);

  return (
    <>
      {/* Recruiter-Focused Hero */}
      <section className="bg-navy-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2dd4bf]/30 bg-[#14b8a6]/10 px-3.5 py-1 text-xs font-semibold text-[#2dd4bf]">
                <Globe2 className="h-3.5 w-3.5" />
                {PROFESSIONAL_PROFILE.location}
              </div>

              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {PROFESSIONAL_PROFILE.fullName}
              </h1>
              <p className="mt-2 text-lg font-medium text-[#8fb4ff]">
                {PROFESSIONAL_PROFILE.headline}
              </p>
              <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
                {PROFESSIONAL_PROFILE.summary}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#career-history"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1448d6]"
                >
                  Explore Career History
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                {cvReady ? (
                  <a
                    href={PROFESSIONAL_PROFILE.cvDocumentPath}
                    download
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0a1d3a] hover:bg-[#eef4ff]"
                  >
                    <Download className="h-4 w-4 text-[#1d5fff]" />
                    Download CV (PDF)
                  </a>
                ) : (
                  <Link
                    href="/contact?type=recruiter&source=/experience"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0a1d3a] hover:bg-[#eef4ff]"
                  >
                    <Mail className="h-4 w-4 text-[#1d5fff]" />
                    Request CV / Remote Role Inquiry
                  </Link>
                )}

                {PROFESSIONAL_PROFILE.linkedinUrl && (
                  <a
                    href={PROFESSIONAL_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                {PROFESSIONAL_PROFILE.githubUrl && (
                  <a
                    href={PROFESSIONAL_PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    GitHub
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Founder Identity Card */}
            <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-[#0a1d3a]/85 p-6">
              <div className="flex items-center gap-3.5 mb-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-[#1d5fff] bg-[#050f22] text-xl font-bold text-white">
                  {PROFESSIONAL_PROFILE.initials}
                </span>
                <div>
                  <p className="text-sm font-bold text-white">
                    {PROFESSIONAL_PROFILE.fullName}
                  </p>
                  <p className="text-xs text-slate-300">Founder, PK-TANK</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                {PROFESSIONAL_PROFILE.historicalVsRemoteNote}
              </p>
              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2 text-xs">
                <span className="text-slate-400">
                  Experience and availability:
                </span>
                <a
                  href="#career-history"
                  className="font-mono text-[#2dd4bf] hover:underline inline-flex items-center gap-1"
                >
                  Contact for remote opportunities
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PortfolioSpotlight recruiter />

      <section id="career-history" className="scroll-mt-24 py-14 sm:py-18 bg-white border-b border-[#dbe4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0a1d3a]">Professional Experience</h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">Hands-on service engineering, technical reporting, project coordination and customer support.</p>
          <div className="mt-7 space-y-4">
            {PROFESSIONAL_PROFILE.careerHistory.map((role) => (
              <article key={role.organization} className="grid gap-4 rounded-2xl border border-[#dbe4f0] bg-[#f7f9fc] p-5 sm:grid-cols-[220px_1fr] sm:p-6">
                <div className="border-l-4 border-[#0d9488] pl-4">
                  <p className="text-sm font-bold text-[#0a1d3a]">{role.organization}</p>
                  <p className="mt-1 text-sm font-semibold text-[#0f766e]">{role.period}</p>
                  <p className="mt-1 text-xs text-slate-500">{role.location}</p>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0a1d3a]">{role.role}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {role.highlights.map((highlight) => <li key={highlight} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0d9488]"/><span>{highlight}</span></li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/projects" className="rounded-lg border border-[#c6d3e3] px-4 py-2.5 text-sm font-semibold text-[#0a1d3a]">View project evidence</Link>
            <Link href="/contact?type=recruiter&source=/experience" className="rounded-lg bg-[#1d5fff] px-4 py-2.5 text-sm font-semibold text-white">Discuss a remote role</Link>
          </div>
        </div>
      </section>

      {/* Interactive 6-Track Career Selector */}
      <section className="py-16 bg-[#f6f8fb] border-b border-[#dbe4f0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
              Role Alignment Explorer
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0a1d3a]">
              Interactive Career-Track Selector
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Recruiters and hiring managers can switch tracks below to inspect
              relevant skills, verified experience areas, and matching project
              proof for each remote role type.
            </p>
          </div>

          <CareerTrackSelector tracks={PROFESSIONAL_PROFILE.careerTracks} />
        </div>
      </section>

      {/* Verified Focus Areas & Structured Credentials / History Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Verified Core Competencies */}
          <div className="lg:col-span-6 rounded-2xl border border-[#dbe4f0] bg-[#f6f8fb] p-6 sm:p-7">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="h-5 w-5 text-[#1d5fff]" />
              <h2 className="text-xl font-bold text-[#0a1d3a]">
                Technical &amp; Operational Focus Areas
              </h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              {PROFESSIONAL_PROFILE.verifiedFocusAreas.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Credentials & Full History Block (Zero Fabricated Dates/Issuers) */}
          <div className="lg:col-span-6 rounded-2xl border border-[#dbe4f0] bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-[#0d9488]" />
                <h2 className="text-xl font-bold text-[#0a1d3a]">
                  Education &amp; Credentials
                </h2>
              </div>

              <p className="mb-4 text-xs leading-relaxed text-slate-500">Qualifications listed in the supplied CV. Credential verification links and certificate images have not been supplied.</p>
              {PROFESSIONAL_PROFILE.education.map((edu) => (
                <div key={edu.degree} className="mb-4 rounded-xl border border-[#dbe4f0] bg-[#f0fdfa] p-4">
                  <p className="text-sm font-bold text-[#0a1d3a]">{edu.degree}</p>
                  <p className="mt-1 text-xs text-slate-600">{edu.institution} · {edu.period}</p>
                </div>
              ))}
              {PROFESSIONAL_PROFILE.credentials.length > 0 ? (
                <ul className="space-y-3">
                  {PROFESSIONAL_PROFILE.credentials.map((cred) => (
                    <li
                      key={cred.name}
                      className="rounded-xl border border-[#eef2f7] bg-[#f6f8fb] p-4"
                    >
                      <p className="text-sm font-bold text-[#0a1d3a]">
                        {cred.name}
                      </p>
                      <p className="text-xs text-slate-600">
                        {cred.issuer}
                        {cred.date ? ` · ${cred.date}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-xl border border-[#dbe4f0] bg-[#f6f8fb] p-5 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Info className="h-4 w-4 text-[#1d5fff] shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-700 leading-relaxed">
                      To keep business services and personal career records
                      distinct — and avoid publishing unverified credential
                      dates or third-party certificates without direct
                      verification — additional qualifications and certificates are available upon recruiter inquiry.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-[#eef2f7] flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0a1d3a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#10294e]"
              >
                Explore Portfolio Projects
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact?type=recruiter&source=/experience"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#c6d3e3] px-4 py-2.5 text-sm font-semibold text-[#0a1d3a] hover:border-[#1d5fff] hover:text-[#1d5fff]"
              >
                Send Remote Employment Inquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
