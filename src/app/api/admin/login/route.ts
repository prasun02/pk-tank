import { NextResponse } from "next/server";
import { adminLoginSchema } from "@/lib/validation";
import {
  createAdminSessionToken,
  getAdminCookieOptions,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    if (!isAdminConfigured()) {
      return NextResponse.json(
        {
          error:
            "Admin authentication is not configured yet. Please set ADMIN_EMAIL, ADMIN_PASSWORD_HASH, and ADMIN_SESSION_SECRET in .env.local.",
        },
        { status: 503 }
      );
    }

    const ip = getClientIp(request);
    const rate = checkRateLimit(`admin-login:${ip}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many login attempts. Please wait before trying again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const body: unknown = await request.json().catch(() => null);
    const parsed = adminLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email and password." },
        { status: 400 }
      );
    }

    const valid = verifyAdminCredentials(
      parsed.data.email,
      parsed.data.password
    );
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid administrator email or password." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(parsed.data.email);
    const response = NextResponse.json({
      ok: true,
      email: parsed.data.email,
      role: "admin",
    });

    const cookieOpts = getAdminCookieOptions();
    response.cookies.set(cookieOpts.name, token, {
      httpOnly: cookieOpts.httpOnly,
      sameSite: cookieOpts.sameSite,
      secure: cookieOpts.secure,
      path: cookieOpts.path,
      maxAge: cookieOpts.maxAge,
    });

    return response;
  } catch (err) {
    console.error("[POST /api/admin/login] Error:", err);
    return NextResponse.json(
      { error: "Authentication service encountered an error." },
      { status: 500 }
    );
  }
}
