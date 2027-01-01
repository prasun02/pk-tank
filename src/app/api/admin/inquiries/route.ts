import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getLeadRepository } from "@/lib/db";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const url = new URL(request.url);
    const search = url.searchParams.get("search") || undefined;
    const service = url.searchParams.get("service") || undefined;
    const country = url.searchParams.get("country") || undefined;
    const status = url.searchParams.get("status") || undefined;
    const inquiryType = url.searchParams.get("type") || undefined;

    const repo = getLeadRepository();
    const [inquiries, summary] = await Promise.all([
      repo.listInquiries({ search, service, country, status, inquiryType }),
      repo.getDashboardSummary(),
    ]);

    return NextResponse.json({ inquiries, summary });
  } catch (err) {
    console.error("[GET /api/admin/inquiries] Error:", err);
    return NextResponse.json(
      { error: "Failed to load inquiries." },
      { status: 500 }
    );
  }
}
