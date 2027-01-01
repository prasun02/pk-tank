import { publicPageMetadata } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import {
  MapPin,
  Clock,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { ClientInquiryForm } from "@/components/ClientInquiryForm";
import type { InquiryType } from "@/lib/validation";

export const metadata: Metadata = publicPageMetadata({
  title: "Contact — Discuss Your Requirements",
  description:
    "Send a structured business project inquiry, workflow improvement request, or remote employment inquiry to PK-TANK.",
  alternates: { canonical: "/contact" },
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    service?: string;
    type?: string;
    budget?: string;
    source?: string;
  }>;
}) {
  const params = await searchParams;
  const rawType = params.type;
  const inquiryType: InquiryType =
    rawType === "recruiter" || rawType === "consultation" ? rawType : "client";

  return (
    <>
      <section className="bg-navy-grid text-white py-14 sm:py-18 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
            Start a Focused Conversation
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            Discuss Your Requirements
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Whether you need a practical technical support system, business
            workflow software, a corporate website, or want to discuss an
            international remote role, share clear context below.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#f6f8fb]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Guidance Column */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#dbe4f0] bg-white p-6 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-[#0a1d3a]">
                How Inquiries Are Handled
              </h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                  <span>
                    Every submission receives a real tracking reference ID saved
                    securely to our lead portal.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                  <span>
                    We review the operational problem first and ask focused
                    clarifying questions before proposing scope.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                  <span>
                    No automated spam drip campaigns or sharing your contact
                    details with third parties.
                  </span>
                </li>
              </ul>

              <div className="pt-4 border-t border-[#eef2f7] space-y-2.5 text-xs text-slate-600">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#1d5fff]" />
                  <span>{SITE_CONFIG.location}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#1d5fff]" />
                  <span>Remote-first across international time zones</span>
                </p>
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#0d9488]" />
                  <span>
                    Protected by validation, spam checks &amp; rate limiting
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#dbe4f0] bg-white p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-[#0a1d3a]">
                Other Pathways
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/partners"
                    className="text-[#1d5fff] font-medium hover:underline"
                  >
                    Referral or Partnership Inquiry →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/experience"
                    className="text-[#1d5fff] font-medium hover:underline"
                  >
                    Explore Remote Career Tracks →
                  </Link>
                </li>
                <li>
                  <a
                    href="/documents/prasun-samadder-cv.pdf"
                    download
                    className="inline-flex items-center gap-1 text-slate-700 font-medium hover:text-[#1d5fff]"
                  >
                    Download CV
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </aside>

          {/* Right Form Column */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-[#dbe4f0] bg-white p-4 text-sm text-slate-700">
              <span>Prefer to email directly?</span>
              <a className="font-semibold text-[#1d5fff] hover:underline" href={`mailto:${SITE_CONFIG.contact.publicEmail}`}>{SITE_CONFIG.contact.publicEmail}</a>
            </div>
            <ClientInquiryForm
              defaultService={params.service}
              defaultInquiryType={inquiryType}
              defaultBudget={params.budget}
              sourcePage={params.source || "/contact"}
            />
          </div>
        </div>
      </section>
    </>
  );
}
