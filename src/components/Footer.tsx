import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { SERVICES } from "@/content/services";
import { INDUSTRIES } from "@/content/industries";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050f22] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#1d5fff] bg-gradient-to-br from-[#10294e] to-[#050f22] text-sm font-bold text-white">
                PK
              </span>
              <div>
                <span className="block text-base font-bold tracking-wide text-white">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="block text-xs text-slate-400">
                  {SITE_CONFIG.descriptor}
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              {SITE_CONFIG.positioning} Practical technical support systems,
              workflow automation, responsive corporate websites, and AI-assisted
              operations.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-[#2dd4bf]">
              <span className="h-2 w-2 rounded-full bg-[#2dd4bf]" />
              {SITE_CONFIG.location}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/consultation"
                  className="text-[#2dd4bf] hover:text-white transition-colors"
                >
                  Process Improvement Review
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries & Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Industries &amp; Work
            </h3>
            <ul className="space-y-2.5 text-sm">
              {INDUSTRIES.map((ind) => (
                <li key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {ind.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="hover:text-white transition-colors"
                >
                  All Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="hover:text-white transition-colors"
                >
                  Insights &amp; Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect & Recruiters Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Business &amp; Careers
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/contact"
                  className="font-medium text-white hover:text-[#2dd4bf] transition-colors"
                >
                  Discuss Your Requirements →
                </Link>
              </li>
              <li>
                <Link
                  href="/partners"
                  className="hover:text-white transition-colors"
                >
                  Referrals &amp; Partnerships
                </Link>
              </li>
              <li>
                <Link
                  href="/experience"
                  className="hover:text-white transition-colors"
                >
                  Professional Profile &amp; Remote Careers
                </Link>
              </li>
              <li>
                <a
                  href="/documents/prasun-samadder-cv.pdf"
                  download
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-[#2dd4bf] transition-colors"
                >
                  Download CV
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors pt-1"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Lead Portal (Admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>
            © {year} {SITE_CONFIG.brandName}. All rights reserved. ·{" "}
            {SITE_CONFIG.slogan}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
