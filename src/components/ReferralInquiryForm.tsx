"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Handshake } from "lucide-react";
import { CONTACT_METHOD_OPTIONS } from "@/content/site";
import { PARTNER_TYPES } from "@/lib/validation";
import { trackConversionEvent } from "@/lib/analytics";

export function ReferralInquiryForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [country, setCountry] = useState("");
  const [partnerType, setPartnerType] = useState("");
  const [referralDetails, setReferralDetails] = useState("");
  const [preferredContactMethod, setPreferredContactMethod] = useState("Email");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [formStartedAt, setFormStartedAt] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setFormStartedAt(Date.now());
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (
      fullName.trim().length < 2 ||
      !email.includes("@") ||
      country.trim().length < 2 ||
      !partnerType ||
      referralDetails.trim().length < 20 ||
      !privacyConsent
    ) {
      setErrorMessage(
        "Please complete all required fields (minimum 20 characters for referral details) and confirm privacy consent."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/referrals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          organization,
          country,
          partnerType,
          referralDetails,
          preferredContactMethod,
          privacyConsent,
          websiteHoneypot,
          formStartedAt,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(
          data.error || "Unable to submit partnership inquiry. Please retry."
        );
        return;
      }

      trackConversionEvent("referral_inquiry_submitted", {
        partnerType,
      });
      setSubmittedRef(data.referenceCode);
    } catch {
      setErrorMessage("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-bold text-[#0a1d3a]">
              Partnership Inquiry Logged
            </h3>
            <p className="mt-1.5 text-sm text-slate-700">
              Thank you, <span className="font-semibold">{fullName}</span>. Your
              introduction has been saved for review.
            </p>
            <div className="mt-3 inline-block rounded-lg border border-emerald-300 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#0a1d3a]">
              Reference: {submittedRef}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#dbe4f0] bg-white p-6 sm:p-8 shadow-sm"
    >
      <h2 className="text-xl font-bold text-[#0a1d3a]">
        Discuss a Referral or Professional Collaboration
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Introduce yourself or a potential client fit. Specific collaboration terms
        are discussed transparently on a case-by-case basis before any
        engagement begins.
      </p>

      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="ref-name"
            className="block text-sm font-semibold text-[#0a1d3a]"
          >
            Full name <span className="text-red-600">*</span>
          </label>
          <input
            id="ref-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-[#c6d3e3] px-3.5 py-2.5 text-sm focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
          />
        </div>

        <div>
          <label
            htmlFor="ref-email"
            className="block text-sm font-semibold text-[#0a1d3a]"
          >
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="ref-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-[#c6d3e3] px-3.5 py-2.5 text-sm focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
          />
        </div>

        <div>
          <label
            htmlFor="ref-org"
            className="block text-sm font-semibold text-[#0a1d3a]"
          >
            Company / Practice (optional)
          </label>
          <input
            id="ref-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-[#c6d3e3] px-3.5 py-2.5 text-sm focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
          />
        </div>

        <div>
          <label
            htmlFor="ref-country"
            className="block text-sm font-semibold text-[#0a1d3a]"
          >
            Country <span className="text-red-600">*</span>
          </label>
          <input
            id="ref-country"
            type="text"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-[#c6d3e3] px-3.5 py-2.5 text-sm focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
          />
        </div>

        <div>
          <label
            htmlFor="ref-type"
            className="block text-sm font-semibold text-[#0a1d3a]"
          >
            Partner category <span className="text-red-600">*</span>
          </label>
          <select
            id="ref-type"
            required
            value={partnerType}
            onChange={(e) => setPartnerType(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-[#c6d3e3] bg-white px-3.5 py-2.5 text-sm focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
          >
            <option value="" disabled>
              Select partner role
            </option>
            {PARTNER_TYPES.map((pt) => (
              <option key={pt} value={pt}>
                {pt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="ref-contact"
            className="block text-sm font-semibold text-[#0a1d3a]"
          >
            Preferred contact method
          </label>
          <select
            id="ref-contact"
            value={preferredContactMethod}
            onChange={(e) => setPreferredContactMethod(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-[#c6d3e3] bg-white px-3.5 py-2.5 text-sm focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
          >
            {CONTACT_METHOD_OPTIONS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="ref-details"
            className="block text-sm font-semibold text-[#0a1d3a]"
          >
            How would you like to collaborate or refer?{" "}
            <span className="text-red-600">*</span>
          </label>
          <textarea
            id="ref-details"
            rows={4}
            required
            minLength={20}
            value={referralDetails}
            onChange={(e) => setReferralDetails(e.target.value)}
            placeholder="Share your area of work, the types of clients you support, or a specific project introduction you have in mind."
            className="mt-1.5 block w-full rounded-lg border border-[#c6d3e3] px-3.5 py-2.5 text-sm focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={privacyConsent}
              onChange={(e) => setPrivacyConsent(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-[#c6d3e3] text-[#1d5fff]"
            />
            <span className="text-xs text-slate-600">
              I agree to PK-TANK&apos;s{" "}
              <Link
                href="/privacy"
                className="font-semibold text-[#1d5fff] hover:underline"
              >
                Privacy Policy
              </Link>{" "}
              for handling this partnership inquiry.
            </span>
          </label>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0d9488] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0f766e] disabled:opacity-60 transition-colors focus-ring"
        >
          <Handshake className="h-4 w-4" />
          {submitting ? "Submitting..." : "Send Partnership Inquiry"}
        </button>
      </div>
    </form>
  );
}
