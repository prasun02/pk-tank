import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getLeadRepository } from "@/lib/db";
import { updateInquirySchema } from "@/lib/validation";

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
    const parsed = updateInquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload.", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    const repo = getLeadRepository();
    const updated = await repo.updateInquiry(id, parsed.data);
    if (!updated) {
      return NextResponse.json(
        { error: "Inquiry record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ inquiry: updated });
  } catch (err) {
    console.error("[PATCH /api/admin/inquiries/[id]] Error:", err);
    return NextResponse.json(
      { error: "Failed to update inquiry." },
      { status: 500 }
    );
  }
}
