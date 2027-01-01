"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import {
  SERVICE_INQUIRY_OPTIONS,
  BUDGET_OPTIONS_BY_CURRENCY,
  TIMELINE_OPTIONS,
  CONTACT_METHOD_OPTIONS,
  type BudgetCurrency,
  type ServiceInquiryOption,
} from "@/content/site";
import type { InquiryType } from "@/lib/validation";
import { trackConversionEvent } from "@/lib/analytics";

interface ClientInquiryFormProps {
  defaultService?: string;
  defaultInquiryType?: InquiryType;
  defaultBudget?: string;
  sourcePage?: string;
  compactHeader?: boolean;
}

export function ClientInquiryForm({
  defaultService,
  defaultInquiryType = "client",
  defaultBudget = "",
  sourcePage = "/contact",
  compactHeader = false,
}: ClientInquiryFormProps) {
  const validInitialService: ServiceInquiryOption | "" =
    SERVICE_INQUIRY_OPTIONS.includes(defaultService as ServiceInquiryOption)
      ? (defaultService as ServiceInquiryOption)
      : defaultInquiryType === "recruiter"
        ? "IT Operations Support"
        : "";

  const initialCurrency: BudgetCurrency =
    defaultBudget && defaultBudget.includes("$") ? "USD" : "BDT";

  const [step, setStep] = useState<1 | 2>(1);
  const [inquiryType, setInquiryType] =
    useState<InquiryType>(defaultInquiryType);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState("");
  const [serviceOfInterest, setServiceOfInterest] =
    useState<string>(validInitialService);
  const [projectDescription, setProjectDescription] = useState("");
  const [preferredContactMethod, setPreferredContactMethod] =
    useState<string>("Email");
  const [contactHandle, setContactHandle] = useState("");
  const [budgetCurrency, setBudgetCurrency] =
    useState<BudgetCurrency>(initialCurrency);
  const [budgetRange, setBudgetRange] = useState(defaultBudget);
  const [desiredTimeline, setDesiredTimeline] = useState("");
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [formStartedAt, setFormStartedAt] = useState<number>(0);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<{
    referenceCode: string;
    emailNotification: string;
  } | null>(null);

  useEffect(() => {
    setFormStartedAt(Date.now());
  }, []);

  function validateStep1(): Record<string, string> {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errs.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (country.trim().length < 2) {
      errs.country = "Please enter your country.";
    }
    if (!serviceOfInterest) {
      errs.serviceOfInterest = "Please select a service or focus area.";
    }
    if (projectDescription.trim().length < 20) {
      errs.projectDescription =
        "Please provide at least 20 characters describing your needs or workflow.";
    }
    return errs;
  }

  function handleNextStep() {
    setErrorMessage(null);
    const errs = validateStep1();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setErrorMessage("Please complete the essential details below to continue.");
      return;
    }
    setStep(2);
  }

  function handleCurrencyChange(next: BudgetCurrency) {
    setBudgetCurrency(next);
    setBudgetRange("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    const step1Errors = validateStep1();
    const allErrors: Record<string, string> = { ...step1Errors };
    if (!privacyConsent) {
      allErrors.privacyConsent =
        "Please confirm privacy consent before submitting.";
    }
    setFieldErrors(allErrors);

    if (Object.keys(step1Errors).length > 0) {
      setStep(1);
      setErrorMessage("Please review the highlighted essential fields.");
      return;
    }
    if (Object.keys(allErrors).length > 0) {
      setErrorMessage("Please confirm privacy consent to submit your inquiry.");
      return;
    }

    setSubmitting(true);
    try {
      const utmSource =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("utm_source") || ""
          : "";

      const formattedBudget = budgetRange
        ? budgetRange.startsWith("BDT") ||
          budgetRange.startsWith("$") ||
          budgetRange.includes("Under") ||
          budgetRange.includes("guidance") ||
          budgetRange.includes("Retainer")
          ? budgetRange
          : `${budgetCurrency}: ${budgetRange}`
        : "";

      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          fullName,
          email,
          companyName,
          country,
          serviceOfInterest,
          projectDescription,
          preferredContactMethod,
          contactHandle,
          budgetRange: formattedBudget,
          desiredTimeline,
          privacyConsent,
          sourcePage,
          utmSource,
          websiteHoneypot,
          formStartedAt,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(
          data.error || "Unable to submit your inquiry. Please check your input."
        );
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          if (["fullName", "email", "country", "serviceOfInterest", "projectDescription"].some((key) => data.fieldErrors[key])) setStep(1);
        }
        return;
      }

      trackConversionEvent("inquiry_submitted", {
        type: inquiryType,
        service: serviceOfInterest,
      });

      setSubmittedRef({
        referenceCode: data.referenceCode,
        emailNotification: data.emailNotification,
      });
    } catch {
      setErrorMessage(
        "A network error occurred while sending your inquiry. Submission could not be confirmed; please check your connection before retrying."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-bold text-[#0a1d3a]">
              Inquiry Recorded Successfully
            </h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              Thank you, <span className="font-semibold">{fullName}</span>. Your{" "}
              {inquiryType === "recruiter"
                ? "remote employment / recruiter inquiry"
                : inquiryType === "consultation"
                  ? "workflow improvement request"
                  : "project inquiry"}{" "}
              has been securely saved in PK-TANK&apos;s lead management system.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-300 bg-white px-3.5 py-2 text-xs font-mono font-semibold text-[#0a1d3a]">
              Reference ID: {submittedRef.referenceCode}
            </div>
            <p className="mt-3 text-xs text-slate-600">
              Keep this reference ID for follow-up communication. We review new
              requirements carefully before proposing practical next steps.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setStep(1);
                  setFullName("");
                  setEmail("");
                  setCompanyName("");
                  setCountry("");
                  setProjectDescription("");
                  setContactHandle("");
                  setBudgetRange("");
                  setDesiredTimeline("");
                  setPrivacyConsent(false);
                  setFormStartedAt(Date.now());
                }}
                className="rounded-xl border border-[#dce5f0] bg-white px-4 py-2 text-xs font-semibold text-[#0a1d3a] hover:bg-[#f7f9fc]"
              >
                Submit Another Inquiry
              </button>
              <Link
                href="/projects"
                className="rounded-xl bg-[#0a1d3a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#10294e]"
              >
                Explore Relevant Work
              </Link>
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
      className="rounded-3xl border border-[#dce5f0] bg-white p-6 sm:p-8 shadow-sm"
    >
      {/* 2-Step Progress Indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs font-semibold mb-2">
          <span className={step === 1 ? "text-[#1d5fff]" : "text-[#0f766e]"}>
            Step 1: Essential Details
          </span>
          <span className={step === 2 ? "text-[#1d5fff]" : "text-slate-400"}>
            Step 2: Optional Scope &amp; Submit
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-1.5 rounded-full bg-[#1d5fff]" />
          <div
            className={`h-1.5 rounded-full transition-colors ${
              step === 2 ? "bg-[#0d9488]" : "bg-[#eef3f9]"
            }`}
          />
        </div>
      </div>

      {!compactHeader && (
        <div className="mb-6">
          <div
            className="flex flex-wrap gap-2 mb-4"
            role="group"
            aria-label="Inquiry purpose"
          >
            {(
              [
                { id: "client", label: "Business Project" },
                { id: "consultation", label: "Workflow Review / Demo" },
                { id: "recruiter", label: "Recruiter / Remote Role" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setInquiryType(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors focus-ring ${
                  inquiryType === tab.id
                    ? "bg-[#0a1d3a] text-white border-[#0a1d3a]"
                    : "bg-[#f7f9fc] text-slate-700 border-[#dce5f0] hover:border-[#3d7bff]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <h2 className="text-xl font-extrabold text-[#0a1d3a]">
            {step === 1
              ? inquiryType === "recruiter"
                ? "Share Your Role Opportunity"
                : "Tell Us Briefly What You Need"
              : "Optional Context & Final Confirmation"}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {step === 1
              ? "Just the essentials first — no account signup or formal technical specification needed."
              : "Add optional company, budget, or timeline details (or leave blank if you prefer guidance first)."}
          </p>
        </div>
      )}

      {/* Hidden Honeypot Field for Bot Filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteHoneypot">Website</label>
        <input
          id="websiteHoneypot"
          name="websiteHoneypot"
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
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* STEP 1 — ESSENTIALS ONLY */}
      {step === 1 && (
        <div className="animate-panel-enter grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-semibold text-[#0a1d3a]"
            >
              Full name <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Alex Morgan"
              aria-invalid={Boolean(fieldErrors.fullName)}
              className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] placeholder:text-slate-400 focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-[#0a1d3a]"
            >
              Email address <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={160}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              aria-invalid={Boolean(fieldErrors.email)}
              className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] placeholder:text-slate-400 focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="country"
              className="block text-sm font-semibold text-[#0a1d3a]"
            >
              Country <span className="text-red-600">*</span>
            </label>
            <input
              id="country"
              name="country"
              type="text"
              required
              maxLength={80}
              autoComplete="country-name"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="e.g., Bangladesh, UK, UAE, USA"
              aria-invalid={Boolean(fieldErrors.country)}
              className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] placeholder:text-slate-400 focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
            />
            {fieldErrors.country && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.country}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="serviceOfInterest"
              className="block text-sm font-semibold text-[#0a1d3a]"
            >
              Service of interest <span className="text-red-600">*</span>
            </label>
            <select
              id="serviceOfInterest"
              name="serviceOfInterest"
              required
              value={serviceOfInterest}
              onChange={(e) => setServiceOfInterest(e.target.value)}
              aria-invalid={Boolean(fieldErrors.serviceOfInterest)}
              className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
            >
              <option value="" disabled>
                Select a service area
              </option>
              {SERVICE_INQUIRY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldErrors.serviceOfInterest && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.serviceOfInterest}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="projectDescription"
              className="block text-sm font-semibold text-[#0a1d3a]"
            >
              {inquiryType === "recruiter"
                ? "Role & Opportunity Summary"
                : "What problem would you like to solve?"}{" "}
              <span className="text-red-600">*</span>
            </label>
            <textarea
              id="projectDescription"
              name="projectDescription"
              required
              rows={4}
              minLength={20}
              maxLength={3000}
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              placeholder={
                inquiryType === "recruiter"
                  ? "Share the role title, key responsibilities, remote time zone, and how you would like to connect."
                  : "Briefly describe what is happening today and what a smoother outcome would look like."
              }
              aria-invalid={Boolean(fieldErrors.projectDescription)}
              className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] placeholder:text-slate-400 focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
            />
            <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
              <span>
                {fieldErrors.projectDescription ? (
                  <span className="text-red-600">
                    {fieldErrors.projectDescription}
                  </span>
                ) : (
                  "Minimum 20 characters."
                )}
              </span>
              <span>{projectDescription.length} / 3000</span>
            </div>
          </div>

          <div className="sm:col-span-2 pt-4 border-t border-[#eef3f9] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-[#0d9488]" />
              Quick 2-step form · No signup required
            </span>
            <button
              type="button"
              onClick={handleNextStep}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d5fff] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1448d6] transition-colors focus-ring"
            >
              Continue to Step 2
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 — OPTIONAL DETAILS + CONSENT + SUBMIT */}
      {step === 2 && (
        <div className="animate-panel-enter space-y-5">
          {/* Compact summary of Step 1 */}
          <div className="rounded-xl border border-[#dce5f0] bg-[#f7f9fc] p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="text-slate-700">
              <strong className="text-[#0a1d3a]">{fullName}</strong> ·{" "}
              {serviceOfInterest} · {country}
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="font-semibold text-[#1d5fff] hover:underline"
            >
              Edit Step 1
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="companyName"
                className="block text-sm font-semibold text-[#0a1d3a]"
              >
                Company / Organization{" "}
                <span className="font-normal text-slate-500">(optional)</span>
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                maxLength={120}
                autoComplete="organization"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Your company name"
                className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] placeholder:text-slate-400 focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
              />
            </div>

            <div>
              <label
                htmlFor="preferredContactMethod"
                className="block text-sm font-semibold text-[#0a1d3a]"
              >
                Preferred contact method
              </label>
              <select
                id="preferredContactMethod"
                name="preferredContactMethod"
                value={preferredContactMethod}
                onChange={(e) => setPreferredContactMethod(e.target.value)}
                className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
              >
                {CONTACT_METHOD_OPTIONS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>

            {preferredContactMethod !== "Email" && (
              <div className="sm:col-span-2">
                <label
                  htmlFor="contactHandle"
                  className="block text-sm font-semibold text-[#0a1d3a]"
                >
                  {preferredContactMethod} handle / number (optional)
                </label>
                <input
                  id="contactHandle"
                  name="contactHandle"
                  type="text"
                  maxLength={120}
                  value={contactHandle}
                  onChange={(e) => setContactHandle(e.target.value)}
                  placeholder="Phone number, LinkedIn profile, or preferred time zone"
                  className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] placeholder:text-slate-400 focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
                />
              </div>
            )}

            {inquiryType !== "recruiter" && (
              <>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="budgetRange"
                      className="block text-sm font-semibold text-[#0a1d3a]"
                    >
                      Estimated budget{" "}
                      <span className="font-normal text-slate-500">
                        (optional)
                      </span>
                    </label>
                    <div
                      role="group"
                      aria-label="Budget currency"
                      className="inline-flex rounded-lg border border-[#c3d2e4] bg-[#f7f9fc] p-0.5 text-[11px] font-bold"
                    >
                      {(["BDT", "USD"] as const).map((cur) => (
                        <button
                          key={cur}
                          type="button"
                          onClick={() => handleCurrencyChange(cur)}
                          className={`rounded-md px-2 py-0.5 transition-colors ${
                            budgetCurrency === cur
                              ? "bg-[#0a1d3a] text-white"
                              : "text-slate-600 hover:text-[#0a1d3a]"
                          }`}
                        >
                          {cur}
                        </button>
                      ))}
                    </div>
                  </div>
                  <select
                    id="budgetRange"
                    name="budgetRange"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
                  >
                    <option value="">
                      Select {budgetCurrency} range (optional)
                    </option>
                    {BUDGET_OPTIONS_BY_CURRENCY[budgetCurrency].map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="desiredTimeline"
                    className="block text-sm font-semibold text-[#0a1d3a]"
                  >
                    Desired timeline{" "}
                    <span className="font-normal text-slate-500">
                      (optional)
                    </span>
                  </label>
                  <select
                    id="desiredTimeline"
                    name="desiredTimeline"
                    value={desiredTimeline}
                    onChange={(e) => setDesiredTimeline(e.target.value)}
                    className="mt-1.5 block w-full rounded-xl border border-[#c3d2e4] bg-white px-3.5 py-2.5 text-sm text-[#0f1b2d] focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
                  >
                    <option value="">Select timeline (optional)</option>
                    {TIMELINE_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div className="sm:col-span-2 pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  id="privacyConsent"
                  name="privacyConsent"
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#c3d2e4] text-[#1d5fff] focus:ring-[#1d5fff]"
                />
                <span className="text-xs leading-relaxed text-slate-600">
                  I agree that PK-TANK may store and use these details strictly
                  to respond to my inquiry in accordance with the{" "}
                  <Link
                    href="/privacy"
                    className="font-semibold text-[#1d5fff] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  . Your details are never sold or shared with third parties.{" "}
                  <span className="text-red-600">*</span>
                </span>
              </label>
              {fieldErrors.privacyConsent && (
                <p className="mt-1 text-xs text-red-600">
                  {fieldErrors.privacyConsent}
                </p>
              )}
            </div>
          </div>

          <div className="pt-5 border-t border-[#eef3f9] flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#c3d2e4] bg-white px-4 py-2.5 text-sm font-semibold text-[#0a1d3a] hover:bg-[#f7f9fc]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d5fff] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#1448d6] disabled:opacity-60 transition-colors focus-ring"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Submitting..." : "Submit Inquiry"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
