import { NextResponse } from "next/server";
import { getAdminSession, isAdminConfigured } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json(
      { authenticated: false, configured: isAdminConfigured() },
      { status: 401 }
    );
  }
  return NextResponse.json({
    authenticated: true,
    email: session.email,
    role: session.role,
  });
}
