import { NextResponse } from "next/server";
import { referralInquirySchema } from "@/lib/validation";
import {
  checkRateLimit,
  evaluateSpamSignals,
  getClientIp,
} from "@/lib/rate-limit";
import { getLeadRepository } from "@/lib/db";
import { sendInquiryEmailNotification } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`referral:${ip}`, 6, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many referral submissions from this connection. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body: unknown = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = referralInquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          error: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const spamCheck = evaluateSpamSignals(
      data.websiteHoneypot,
      data.formStartedAt
    );
    if (spamCheck.isSpam) {
      return NextResponse.json(
        { error: "Unable to verify submission. Please try submitting normally." },
        { status: 400 }
      );
    }

    const repo = getLeadRepository();
    const created = await repo.createReferral({
      fullName: data.fullName,
      email: data.email,
      organization: data.organization,
      country: data.country,
      partnerType: data.partnerType,
      referralDetails: data.referralDetails,
      preferredContactMethod: data.preferredContactMethod,
      privacyConsent: data.privacyConsent,
    });

    const emailResult = await sendInquiryEmailNotification({
      subject: `[PK-TANK ${created.referenceCode}] New Partner / Referral Inquiry — ${created.partnerType}`,
      replyTo: created.email,
      text: [
        `Reference: ${created.referenceCode}`,
        `Name: ${created.fullName}`,
        `Email: ${created.email}`,
        `Organization: ${created.organization || "N/A"}`,
        `Country: ${created.country}`,
        `Partner Category: ${created.partnerType}`,
        `Preferred Contact: ${created.preferredContactMethod}`,
        "",
        "Referral / Partnership Context:",
        created.referralDetails,
      ].join("\n"),
    });

    return NextResponse.json(
      {
        ok: true,
        referenceCode: created.referenceCode,
        createdAt: created.createdAt,
        emailNotification: emailResult.status,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/referrals] Error:", err);
    return NextResponse.json(
      {
        error:
          "We could not record your partnership inquiry due to a server error. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
