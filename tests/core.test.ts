import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  clientInquirySchema,
  referralInquirySchema,
  sanitizeText,
} from "../src/lib/validation";
import {
  checkRateLimit,
  evaluateSpamSignals,
} from "../src/lib/rate-limit";
import {
  hashPassword,
  verifyPassword,
  createAdminSessionToken,
  verifyAdminSessionToken,
} from "../src/lib/auth";
import {
  SqliteLeadRepository,
  closeSqliteConnection,
} from "../src/lib/db/sqlite-adapter";
import { PROJECTS } from "../src/content/projects";
import { SERVICES } from "../src/content/services";
import { INDUSTRIES } from "../src/content/industries";
import { INSIGHTS } from "../src/content/insights";
import {
  SITE_CONFIG,
  BUDGET_OPTIONS_BY_CURRENCY,
} from "../src/content/site";
import { calculateEfficiencyEstimate } from "../src/lib/calculator";

test("validation accepts valid client inquiry and rejects short description", () => {
  const valid = clientInquirySchema.safeParse({
    inquiryType: "client",
    fullName: "  Sarah Ahmed  ",
    email: "SARAH@Example.com",
    companyName: "Northline ISP",
    country: "Bangladesh",
    serviceOfInterest: "Business Workflow Automation",
    projectDescription:
      "We need a structured requisition approval workflow replacing daily spreadsheet tracking.",
    preferredContactMethod: "Email",
    privacyConsent: true,
  });
  assert.equal(valid.success, true);
  if (valid.success) {
    assert.equal(valid.data.fullName, "Sarah Ahmed");
    assert.equal(valid.data.email, "sarah@example.com");
  }

  const invalid = clientInquirySchema.safeParse({
    fullName: "A",
    email: "bad-email",
    country: "",
    serviceOfInterest: "Unknown",
    projectDescription: "too short",
    privacyConsent: false,
  });
  assert.equal(invalid.success, false);
});

test("validation enforces referral inquiry rules and strips control chars", () => {
  assert.equal(sanitizeText("Hello\u0007 World  "), "Hello World");

  const ok = referralInquirySchema.safeParse({
    fullName: "David Kim",
    email: "david@consult.io",
    organization: "Kim Advisory",
    country: "Singapore",
    partnerType: "Business Consultant",
    referralDetails:
      "Advising two SME distribution clients who need organized RMA and requisition tracking.",
    preferredContactMethod: "Email",
    privacyConsent: true,
  });
  assert.equal(ok.success, true);
});

test("spam filter catches honeypot and impossibly fast submissions", () => {
  assert.equal(evaluateSpamSignals("http://spam.example", Date.now() - 5000).isSpam, true);
  assert.equal(evaluateSpamSignals("", Date.now() - 200).isSpam, true);
  assert.equal(evaluateSpamSignals("", Date.now() - 4000).isSpam, false);
});

test("rate limiter blocks requests above window limit", () => {
  const key = `test-ip-${Date.now()}`;
  assert.equal(checkRateLimit(key, 2, 60_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 60_000).allowed, true);
  const third = checkRateLimit(key, 2, 60_000);
  assert.equal(third.allowed, false);
  assert.ok(third.retryAfterSeconds >= 1);
});

test("password hashing and signed admin session tokens verify cleanly", () => {
  process.env.ADMIN_SESSION_SECRET =
    "test-secret-key-at-least-32-characters-long-1234";

  const hash = hashPassword("StrongPass!2026");
  assert.equal(verifyPassword("StrongPass!2026", hash), true);
  assert.equal(verifyPassword("WrongPass", hash), false);

  const token = createAdminSessionToken("admin@pk-tank.com");
  const verified = verifyAdminSessionToken(token);
  assert.ok(verified);
  assert.equal(verified?.email, "admin@pk-tank.com");
  assert.equal(verified?.role, "admin");

  // Tampered token must be rejected
  assert.equal(verifyAdminSessionToken(`${token}tampered`), null);
});

test("SQLite repository persists, filters, updates inquiries & referrals", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "pktank-test-"));
  process.env.SQLITE_DB_PATH = path.join(tmpDir, "test.sqlite");

  const repo = new SqliteLeadRepository();
  const created = await repo.createInquiry({
    inquiryType: "client",
    fullName: "Nadia Rahman",
    email: "nadia@servicecenter.example",
    companyName: "Metro IT Care",
    country: "UAE",
    serviceOfInterest: "Technical Support Systems",
    projectDescription:
      "Need organized RMA tracking and structured troubleshooting docs for our service center.",
    preferredContactMethod: "Email",
    contactHandle: "",
    budgetRange: "$1,500 – $4,000",
    desiredTimeline: "1–2 months",
    privacyConsent: true,
    sourcePage: "/services/technical-support-systems",
    utmSource: "linkedin",
  });

  assert.ok(created.referenceCode.startsWith("PKT-"));
  assert.equal(created.status, "New Inquiry");

  const updated = await repo.updateInquiry(created.id, {
    status: "Qualified",
    privateNotes: "Good fit for RMA + guided troubleshooting workflow.",
    followUpDate: "2026-12-31",
  });
  assert.equal(updated?.status, "Qualified");
  assert.equal(updated?.followUpDate, "2026-12-31");

  const filtered = await repo.listInquiries({
    country: "UAE",
    status: "Qualified",
  });
  assert.equal(filtered.length, 1);

  const ref = await repo.createReferral({
    fullName: "Tariq Hasan",
    email: "tariq@partner.example",
    organization: "Hasan IT",
    country: "Bangladesh",
    partnerType: "IT Distributor",
    referralDetails:
      "Several retail partners asked for structured warranty tracking workflows.",
    preferredContactMethod: "Email",
    privacyConsent: true,
  });
  assert.ok(ref.referenceCode.startsWith("REF-"));

  const summary = await repo.getDashboardSummary();
  assert.equal(summary.totalInquiries, 1);
  assert.equal(summary.qualifiedLeads, 1);
  assert.equal(summary.pendingFollowUps, 1);
  assert.equal(summary.totalReferrals, 1);

  closeSqliteConnection();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

test("content integrity: all services, industries, insights, and local screenshots exist", () => {
  assert.equal(SERVICES.length, 4);
  assert.equal(INDUSTRIES.length, 3);
  assert.equal(INSIGHTS.length, 8);
  assert.ok(PROJECTS.filter((p) => p.heroShowcase).length === 4);

  for (const project of PROJECTS) {
    assert.ok(
      project.potentialCustomOutcomes.length >= 2,
      `Missing customized implementation outcomes on ${project.slug}`
    );
    for (const shot of project.screenshots) {
      const diskPath = path.join(
        process.cwd(),
        "public",
        shot.src.replace(/^\//, "")
      );
      assert.equal(
        fs.existsSync(diskPath),
        true,
        `Missing authentic screenshot file: ${diskPath}`
      );
    }
  }
});

test("efficiency calculator computes monthly/annual workload and clamps bounds", () => {
  const res = calculateEfficiencyEstimate({
    employees: 4,
    dailyManualMinutes: 60,
    monthlyWorkingDays: 20,
    assumedSavingsPercent: 25,
  });
  // 4 * 60 * 20 = 4800 min = 80 hrs/month
  assert.equal(res.currentMonthlyHours, 80);
  assert.equal(res.currentAnnualHours, 960);
  assert.equal(res.estimatedSavedMonthlyHours, 20);
  assert.equal(res.remainingMonthlyHours, 60);
  assert.equal(res.equivalentWorkdaysSavedPerMonth, 2.5);

  const clamped = calculateEfficiencyEstimate({
    employees: -5,
    dailyManualMinutes: 9999,
    monthlyWorkingDays: 50,
    assumedSavingsPercent: 95,
  });
  assert.ok(clamped.currentMonthlyHours > 0);
  assert.ok(clamped.estimatedSavedMonthlyHours <= clamped.currentMonthlyHours * 0.8 + 0.1);
});

test("service packages include all 7 required fields and budgets separate BDT/USD cleanly", () => {
  assert.equal(SITE_CONFIG.servicePackages.length, 3);
  for (const pkg of SITE_CONFIG.servicePackages) {
    assert.ok(pkg.whoItIsFor.length > 10);
    assert.ok(pkg.businessProblem.length > 10);
    assert.ok(pkg.expectedDeliverables.length >= 3);
    assert.ok(pkg.featuresIncluded.length >= 3);
    assert.ok(pkg.scopeLimitations.length >= 2);
    assert.ok(pkg.supportOptions.length > 10);
    assert.ok(pkg.howToBegin.length > 10);
  }

  // Ensure BDT options do not mix $ symbols and USD options do not mix BDT labels
  for (const opt of BUDGET_OPTIONS_BY_CURRENCY.BDT) {
    assert.equal(opt.includes("$"), false, `Unexpected USD symbol in BDT option: ${opt}`);
  }
  for (const opt of BUDGET_OPTIONS_BY_CURRENCY.USD) {
    assert.equal(opt.includes("BDT"), false, `Unexpected BDT label in USD option: ${opt}`);
  }
});


test("recruiter profile has public CV, history and education, and website example exists", async () => {
  const { PROFESSIONAL_PROFILE } = await import("../src/content/profile");
  assert.equal(fs.existsSync(path.join(process.cwd(), "public", PROFESSIONAL_PROFILE.cvDocumentPath)), true);
  assert.ok(PROFESSIONAL_PROFILE.careerHistory.length >= 3);
  assert.ok(PROFESSIONAL_PROFILE.education.length >= 1);
  assert.ok(PROFESSIONAL_PROFILE.credentials.length >= 4);
  assert.ok(PROFESSIONAL_PROFILE.linkedinUrl.startsWith("https://www.linkedin.com/"));
  assert.ok(PROJECTS.some(p => p.slug === "pk-tank-business-website"));
  for (const service of SERVICES) {
    for (const slug of service.relatedProjectSlugs) assert.ok(PROJECTS.some(p => p.slug === slug), `Unknown project ${slug}`);
  }
});

test("new portfolio records identify ERP scope, source provenance, and safe screenshot filenames", () => {
  const erp = PROJECTS.find(p => p.slug === "tmt-erp");
  assert.ok(erp);
  assert.equal(erp.status, "Operational (owner reported)");
  assert.ok(erp.features.some(s => s.toLowerCase().includes("bandwidth")));
  assert.equal(erp.verifiedSource, "");
  assert.ok(erp.evidenceNote?.includes("owner"));
  assert.equal(erp.screenshots.length, 3);
  assert.deepEqual(erp.screenshots.map(s => s.src.split("/").at(-1)), ["operations-home.webp", "sign-in.webp", "verification.webp"]);
  for (const slug of ["stlogybd", "think-tank", "moner-kotha"]) {
    const entry = PROJECTS.find(p => p.slug === slug);
    assert.ok(entry?.screenshots.length);
    assert.ok(entry?.evidenceNote);
  }
  assert.ok(INDUSTRIES.find(x => x.slug === "internet-service-providers")?.relevantProjectSlugs.includes("tmt-erp"));
});
