import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getLeadRepository } from "@/lib/db";

function escapeCsvCell(value: string): string {
  // Prevent CSV formula injection in spreadsheet apps
  const safeValue = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  if (/[",\n\r]/.test(safeValue)) {
    return `"${safeValue.replace(/"/g, '""')}"`;
  }
  return safeValue;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const repo = getLeadRepository();
    const inquiries = await repo.listInquiries();

    const headers = [
      "Reference",
      "Type",
      "Status",
      "Full Name",
      "Email",
      "Company",
      "Country",
      "Service",
      "Preferred Contact",
      "Contact Handle",
      "Budget",
      "Timeline",
      "Follow-Up Date",
      "Source Page",
      "Created At",
      "Project Description",
      "Private Notes",
    ];

    const lines = [
      headers.map(escapeCsvCell).join(","),
      ...inquiries.map((item) =>
        [
          item.referenceCode,
          item.inquiryType,
          item.status,
          item.fullName,
          item.email,
          item.companyName,
          item.country,
          item.serviceOfInterest,
          item.preferredContactMethod,
          item.contactHandle,
          item.budgetRange,
          item.desiredTimeline,
          item.followUpDate ?? "",
          item.sourcePage,
          item.createdAt,
          item.projectDescription,
          item.privateNotes,
        ]
          .map((v) => escapeCsvCell(String(v ?? "")))
          .join(",")
      ),
    ];

    const csv = lines.join("\r\n");
    const filename = `pk-tank-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[GET /api/admin/inquiries/export] Error:", err);
    return NextResponse.json(
      { error: "Failed to export inquiries." },
      { status: 500 }
    );
  }
}
