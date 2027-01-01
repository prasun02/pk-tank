import { NextResponse } from "next/server";
import { clientInquirySchema } from "@/lib/validation";
import {
  checkRateLimit,
  evaluateSpamSignals,
  getClientIp,
} from "@/lib/rate-limit";
import { getLeadRepository } from "@/lib/db";
import { sendInquiryEmailNotification } from "@/lib/email";

async function saveInquiry(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`inquiry:${ip}`, 8, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many inquiries submitted from this connection. Please wait a few minutes and try again.",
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

    const parsed = clientInquirySchema.safeParse(body);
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
          error: "Please correct the highlighted fields and try again.",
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
    const created = await repo.createInquiry({
      inquiryType: data.inquiryType,
      fullName: data.fullName,
      email: data.email,
      companyName: data.companyName,
      country: data.country,
      serviceOfInterest: data.serviceOfInterest,
      projectDescription: data.projectDescription,
      preferredContactMethod: data.preferredContactMethod,
      contactHandle: data.contactHandle,
      budgetRange: data.budgetRange,
      desiredTimeline: data.desiredTimeline,
      privacyConsent: data.privacyConsent,
      sourcePage: data.sourcePage,
      utmSource: data.utmSource,
    });

    const emailResult = await sendInquiryEmailNotification({
      subject: `[PK-TANK ${created.referenceCode}] New ${created.inquiryType} inquiry — ${created.serviceOfInterest}`,
      replyTo: created.email,
      text: [
        `Reference: ${created.referenceCode}`,
        `Type: ${created.inquiryType}`,
        `Name: ${created.fullName}`,
        `Email: ${created.email}`,
        `Company: ${created.companyName || "N/A"}`,
        `Country: ${created.country}`,
        `Service: ${created.serviceOfInterest}`,
        `Preferred Contact: ${created.preferredContactMethod}${created.contactHandle ? ` (${created.contactHandle})` : ""}`,
        `Budget: ${created.budgetRange || "Not specified"}`,
        `Timeline: ${created.desiredTimeline || "Not specified"}`,
        `Source Page: ${created.sourcePage || "Direct"}`,
        "",
        "Project Description:",
        created.projectDescription,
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
    console.error("[POST /api/inquiries] Error:", err);
    return NextResponse.json(
      {
        error:
          "We could not save your inquiry due to a server error. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}

// Both owned websites use this private lead intake. No cross-origin admin access.
const PORTFOLIO_ORIGIN = "https://prasun.pk-tank.com";
const OWNED_ORIGINS = new Set([PORTFOLIO_ORIGIN,"https://pk-tank.com","https://www.pk-tank.com"]);
function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  return !origin || OWNED_ORIGINS.has(origin) || origin === new URL(request.url).origin;
}
function withCors(request: Request, response: Response) {
  if (request.headers.get("origin") === PORTFOLIO_ORIGIN) {
    response.headers.set("Access-Control-Allow-Origin", PORTFOLIO_ORIGIN);
    response.headers.set("Vary", "Origin");
  }
  response.headers.set("Cache-Control", "no-store");
  return response;
}
export async function OPTIONS(request: Request) {
  if (request.headers.get("origin") !== PORTFOLIO_ORIGIN) return new Response(null,{status:403});
  return withCors(request,new Response(null,{status:204,headers:{
    "Access-Control-Allow-Methods":"POST, OPTIONS",
    "Access-Control-Allow-Headers":"Content-Type",
    "Access-Control-Max-Age":"600",
  }}));
}
export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return NextResponse.json({error:"Origin not allowed."},{status:403});
  const length=Number(request.headers.get("content-length")||0);
  if (length>24000) return withCors(request,NextResponse.json({error:"Request too large."},{status:413}));
  return withCors(request,await saveInquiry(request));
}
