import { publicPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = publicPageMetadata({
  title: "Privacy Policy & Data Protection",
  description:
    "How PK-TANK collects, stores, protects, and uses inquiry and partnership information.",
  alternates: { canonical: "/privacy" },
});

export default function PrivacyPage() {
  return (
    <section className="py-16 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0d9488]">
          Data Protection
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0a1d3a]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Effective date: December 2026 · {SITE_CONFIG.brandName}
        </p>

        <div className="mt-8 space-y-7 text-sm sm:text-base leading-relaxed text-slate-700">
          <div>
            <h2 className="text-lg font-bold text-[#0a1d3a]">
              1. Information You Provide
            </h2>
            <p className="mt-2">
              When you submit a client inquiry, workflow review request, remote
              role inquiry, or referral partnership form on {SITE_CONFIG.brandName} or the linked Prasun Samadder portfolio,
              we collect only the fields you voluntarily submit: your name,
              email address, optional company or organization name, country,
              service or partnership category, preferred contact channel,
              optional budget/timeline preferences, and project description.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0a1d3a]">
              2. How Your Data Is Used
            </h2>
            <p className="mt-2">
              Submitted details are used solely to review your inquiry, follow
              up regarding your request, and coordinate potential engagements or
              collaborations. We never sell, rent, or distribute inquiry records
              to third-party marketing brokers.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0a1d3a]">
              3. Storage, Security &amp; Access Control
            </h2>
            <p className="mt-2">
              Inquiry records are stored in a protected database accessible only
              through authenticated administrator sessions. Public forms apply
              input validation, spam filtering, and connection rate-limiting to
              safeguard service availability.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0a1d3a]">
              4. Analytics &amp; Cookies
            </h2>
            <p className="mt-2">
              Public visitors are not tracked across websites with invasive
              advertising cookies. An HTTP-only session cookie is set exclusively
              for authorized administrators signing into the protected lead
              management portal. Privacy-conscious aggregate analytics activate
              only when explicitly configured by the site operator.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0a1d3a]">
              5. Deletion &amp; Correction Requests
            </h2>
            <p className="mt-2">
              You may request correction or deletion of your inquiry record at
              any time by referencing your inquiry reference ID through our{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#1d5fff] hover:underline"
              >
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
