import { publicPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { Handshake, CheckCircle2, Info } from "lucide-react";
import { ReferralInquiryForm } from "@/components/ReferralInquiryForm";

export const metadata: Metadata = publicPageMetadata({
  title: "Referrals & Professional Partnerships",
  description:
    "Connect with PK-TANK for professional referrals and project collaboration across IT services, business consulting, web design, and engineering.",
  alternates: { canonical: "/partners" },
});

const PARTNER_PROFILES = [
  {
    title: "Business Consultants",
    detail:
      "Advisors helping SMEs reorganize operations who need a practical technical partner to digitize workflows or reporting.",
  },
  {
    title: "IT Service Professionals",
    detail:
      "Support engineers and managed-IT providers whose clients need custom RMA tracking, internal portals, or structured documentation.",
  },
  {
    title: "Independent Freelancers",
    detail:
      "Specialists looking to collaborate or hand off complementary workflow automation, web development, or support-system scopes.",
  },
  {
    title: "Website & Brand Designers",
    detail:
      "Designers who need reliable engineering implementation, technical SEO structure, or custom inquiry/dashboard functionality.",
  },
  {
    title: "IT & Hardware Distributors",
    detail:
      "Distributors whose dealers or enterprise customers need organized support portals, knowledge bases, or requisition workflows.",
  },
  {
    title: "Engineering Professionals",
    detail:
      "Technical project teams needing structured documentation, web dashboards, or practical software prototypes.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <section className="bg-navy-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
            Professional Network
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl">
            Referrals &amp; Professional Partnerships
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Work with organizations that need technical support systems,
            business workflow automation, or a dependable corporate website?
            Let&apos;s explore how we can support your clients professionally.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#0a1d3a] flex items-center gap-2">
                <Handshake className="h-6 w-6 text-[#0d9488]" />
                Who We Collaborate With
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                We welcome introductions and project collaborations built on
                mutual respect, clear client ownership, and transparent delivery.
              </p>
            </div>

            <div className="space-y-3">
              {PARTNER_PROFILES.map((profile) => (
                <div
                  key={profile.title}
                  className="rounded-xl border border-[#dbe4f0] bg-[#f6f8fb] p-4"
                >
                  <h3 className="text-sm font-bold text-[#0a1d3a] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0" />
                    {profile.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {profile.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#dbe4f0] bg-white p-4 flex items-start gap-2.5 text-xs text-slate-600">
              <Info className="h-4 w-4 text-[#1d5fff] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Clear Expectations:</strong> PK-TANK does not publish
                automated affiliate tiers or standardized commission schedules
                at this stage. Collaboration structure, responsibilities, and
                any formal referral terms are agreed clearly in writing before
                joint work proceeds.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ReferralInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
