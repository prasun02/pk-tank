import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getLeadRepository } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const repo = getLeadRepository();
    const referrals = await repo.listReferrals();
    return NextResponse.json({ referrals });
  } catch (err) {
    console.error("[GET /api/admin/referrals] Error:", err);
    return NextResponse.json(
      { error: "Failed to load referral inquiries." },
      { status: 500 }
    );
  }
}
