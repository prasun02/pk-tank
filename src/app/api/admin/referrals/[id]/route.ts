import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getLeadRepository } from "@/lib/db";
import { updateReferralSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body: unknown = await request.json().catch(() => null);
    const parsed = updateReferralSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid referral update payload." },
        { status: 400 }
      );
    }

    const repo = getLeadRepository();
    const updated = await repo.updateReferral(id, parsed.data);
    if (!updated) {
      return NextResponse.json(
        { error: "Referral record not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ referral: updated });
  } catch (err) {
    console.error("[PATCH /api/admin/referrals/[id]] Error:", err);
    return NextResponse.json(
      { error: "Failed to update referral record." },
      { status: 500 }
    );
  }
}
