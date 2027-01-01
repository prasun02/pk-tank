import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import type {
  CreateInquiryData,
  CreateReferralData,
  DashboardSummary,
  InquiryFilters,
  InquiryRecord,
  LeadRepository,
  ReferralRecord,
} from "./types";
import type {
  InquiryType,
  LeadStatus,
  ReferralStatus,
} from "@/lib/validation";

let dbInstance: DatabaseSync | null = null;
let initializedPath: string | null = null;

export function closeSqliteConnection(): void {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
    initializedPath = null;
  }
}

function resolveDbPath(): string {
  const configured = process.env.SQLITE_DB_PATH || "./data/pktank.sqlite";
  return path.isAbsolute(configured)
    ? configured
    : path.join(process.cwd(), configured);
}

function getDb(): DatabaseSync {
  const targetPath = resolveDbPath();
  if (dbInstance && initializedPath === targetPath) {
    return dbInstance;
  }

  const dir = path.dirname(targetPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const db = new DatabaseSync(targetPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      inquiry_type TEXT NOT NULL DEFAULT 'client',
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      company_name TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL,
      service_of_interest TEXT NOT NULL,
      project_description TEXT NOT NULL,
      preferred_contact_method TEXT NOT NULL DEFAULT 'Email',
      contact_handle TEXT NOT NULL DEFAULT '',
      budget_range TEXT NOT NULL DEFAULT '',
      desired_timeline TEXT NOT NULL DEFAULT '',
      privacy_consent INTEGER NOT NULL DEFAULT 1,
      source_page TEXT NOT NULL DEFAULT '',
      utm_source TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'New Inquiry',
      private_notes TEXT NOT NULL DEFAULT '',
      follow_up_date TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
    CREATE INDEX IF NOT EXISTS idx_inquiries_service ON inquiries(service_of_interest);
    CREATE INDEX IF NOT EXISTS idx_inquiries_country ON inquiries(country);
    CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);

    CREATE TABLE IF NOT EXISTS referral_inquiries (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      organization TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL,
      partner_type TEXT NOT NULL,
      referral_details TEXT NOT NULL,
      preferred_contact_method TEXT NOT NULL DEFAULT 'Email',
      privacy_consent INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'New Inquiry',
      private_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_referrals_created_at ON referral_inquiries(created_at DESC);
  `);

  dbInstance = db;
  initializedPath = targetPath;
  return db;
}

function generateReferenceCode(prefix: "PKT" | "REF"): string {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `${prefix}-${datePart}-${rand}`;
}

function mapInquiryRow(row: Record<string, unknown>): InquiryRecord {
  return {
    id: String(row.id),
    referenceCode: String(row.reference_code),
    inquiryType: String(row.inquiry_type) as InquiryType,
    fullName: String(row.full_name),
    email: String(row.email),
    companyName: String(row.company_name ?? ""),
    country: String(row.country),
    serviceOfInterest: String(row.service_of_interest),
    projectDescription: String(row.project_description),
    preferredContactMethod: String(row.preferred_contact_method),
    contactHandle: String(row.contact_handle ?? ""),
    budgetRange: String(row.budget_range ?? ""),
    desiredTimeline: String(row.desired_timeline ?? ""),
    privacyConsent: Boolean(row.privacy_consent),
    sourcePage: String(row.source_page ?? ""),
    utmSource: String(row.utm_source ?? ""),
    status: String(row.status) as LeadStatus,
    privateNotes: String(row.private_notes ?? ""),
    followUpDate: row.follow_up_date ? String(row.follow_up_date) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function mapReferralRow(row: Record<string, unknown>): ReferralRecord {
  return {
    id: String(row.id),
    referenceCode: String(row.reference_code),
    fullName: String(row.full_name),
    email: String(row.email),
    organization: String(row.organization ?? ""),
    country: String(row.country),
    partnerType: String(row.partner_type),
    referralDetails: String(row.referral_details),
    preferredContactMethod: String(row.preferred_contact_method),
    privacyConsent: Boolean(row.privacy_consent),
    status: String(row.status) as ReferralStatus,
    privateNotes: String(row.private_notes ?? ""),
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export class SqliteLeadRepository implements LeadRepository {
  async createInquiry(data: CreateInquiryData): Promise<InquiryRecord> {
    const db = getDb();
    const id = crypto.randomUUID();
    const referenceCode = generateReferenceCode("PKT");
    const now = new Date().toISOString();

    const stmt = db.prepare(`
      INSERT INTO inquiries (
        id, reference_code, inquiry_type, full_name, email, company_name,
        country, service_of_interest, project_description, preferred_contact_method,
        contact_handle, budget_range, desired_timeline, privacy_consent,
        source_page, utm_source, status, private_notes, follow_up_date,
        created_at, updated_at
      ) VALUES (
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, 'New Inquiry', '', NULL,
        ?, ?
      )
    `);

    stmt.run(
      id,
      referenceCode,
      data.inquiryType,
      data.fullName,
      data.email,
      data.companyName,
      data.country,
      data.serviceOfInterest,
      data.projectDescription,
      data.preferredContactMethod,
      data.contactHandle,
      data.budgetRange,
      data.desiredTimeline,
      data.privacyConsent ? 1 : 0,
      data.sourcePage,
      data.utmSource,
      now,
      now
    );

    const created = await this.getInquiryById(id);
    if (!created) {
      throw new Error("Failed to read newly created inquiry.");
    }
    return created;
  }

  async listInquiries(filters: InquiryFilters = {}): Promise<InquiryRecord[]> {
    const db = getDb();
    const conditions: string[] = [];
    const params: string[] = [];

    if (filters.service && filters.service !== "all") {
      conditions.push("service_of_interest = ?");
      params.push(filters.service);
    }
    if (filters.country && filters.country !== "all") {
      conditions.push("LOWER(country) = LOWER(?)");
      params.push(filters.country);
    }
    if (filters.status && filters.status !== "all") {
      conditions.push("status = ?");
      params.push(filters.status);
    }
    if (filters.inquiryType && filters.inquiryType !== "all") {
      conditions.push("inquiry_type = ?");
      params.push(filters.inquiryType);
    }
    if (filters.search && filters.search.trim()) {
      const q = `%${filters.search.trim().toLowerCase()}%`;
      conditions.push(`(
        LOWER(full_name) LIKE ? OR
        LOWER(email) LIKE ? OR
        LOWER(company_name) LIKE ? OR
        LOWER(reference_code) LIKE ? OR
        LOWER(project_description) LIKE ? OR
        LOWER(country) LIKE ?
      )`);
      params.push(q, q, q, q, q, q);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const rows = db
      .prepare(`SELECT * FROM inquiries ${whereClause} ORDER BY created_at DESC`)
      .all(...params) as Record<string, unknown>[];

    return rows.map(mapInquiryRow);
  }

  async getInquiryById(id: string): Promise<InquiryRecord | null> {
    const db = getDb();
    const row = db
      .prepare("SELECT * FROM inquiries WHERE id = ?")
      .get(id) as Record<string, unknown> | undefined;
    return row ? mapInquiryRow(row) : null;
  }

  async updateInquiry(
    id: string,
    patch: {
      status?: LeadStatus;
      privateNotes?: string;
      followUpDate?: string | null;
    }
  ): Promise<InquiryRecord | null> {
    const existing = await this.getInquiryById(id);
    if (!existing) return null;

    const db = getDb();
    const now = new Date().toISOString();
    const nextStatus = patch.status ?? existing.status;
    const nextNotes =
      patch.privateNotes !== undefined
        ? patch.privateNotes
        : existing.privateNotes;
    const nextFollowUp =
      patch.followUpDate !== undefined
        ? patch.followUpDate || null
        : existing.followUpDate;

    db.prepare(
      `UPDATE inquiries
       SET status = ?, private_notes = ?, follow_up_date = ?, updated_at = ?
       WHERE id = ?`
    ).run(nextStatus, nextNotes, nextFollowUp, now, id);

    return this.getInquiryById(id);
  }

  async createReferral(data: CreateReferralData): Promise<ReferralRecord> {
    const db = getDb();
    const id = crypto.randomUUID();
    const referenceCode = generateReferenceCode("REF");
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO referral_inquiries (
        id, reference_code, full_name, email, organization, country,
        partner_type, referral_details, preferred_contact_method,
        privacy_consent, status, private_notes, created_at, updated_at
      ) VALUES (
        ?, ?, ?, ?, ?, ?,
        ?, ?, ?,
        ?, 'New Inquiry', '', ?, ?
      )
    `).run(
      id,
      referenceCode,
      data.fullName,
      data.email,
      data.organization,
      data.country,
      data.partnerType,
      data.referralDetails,
      data.preferredContactMethod,
      data.privacyConsent ? 1 : 0,
      now,
      now
    );

    const row = db
      .prepare("SELECT * FROM referral_inquiries WHERE id = ?")
      .get(id) as Record<string, unknown>;
    return mapReferralRow(row);
  }

  async listReferrals(): Promise<ReferralRecord[]> {
    const db = getDb();
    const rows = db
      .prepare("SELECT * FROM referral_inquiries ORDER BY created_at DESC")
      .all() as Record<string, unknown>[];
    return rows.map(mapReferralRow);
  }

  async updateReferral(
    id: string,
    patch: { status?: ReferralStatus; privateNotes?: string }
  ): Promise<ReferralRecord | null> {
    const db = getDb();
    const existingRow = db
      .prepare("SELECT * FROM referral_inquiries WHERE id = ?")
      .get(id) as Record<string, unknown> | undefined;
    if (!existingRow) return null;

    const existing = mapReferralRow(existingRow);
    const now = new Date().toISOString();
    const nextStatus = patch.status ?? existing.status;
    const nextNotes =
      patch.privateNotes !== undefined
        ? patch.privateNotes
        : existing.privateNotes;

    db.prepare(
      `UPDATE referral_inquiries
       SET status = ?, private_notes = ?, updated_at = ?
       WHERE id = ?`
    ).run(nextStatus, nextNotes, now, id);

    const updated = db
      .prepare("SELECT * FROM referral_inquiries WHERE id = ?")
      .get(id) as Record<string, unknown>;
    return mapReferralRow(updated);
  }

  async getDashboardSummary(): Promise<DashboardSummary> {
    const db = getDb();
    const inquiries = await this.listInquiries();
    const referrals = await this.listReferrals();

    const byServiceMap = new Map<string, number>();
    const byCountryMap = new Map<string, number>();

    let newInquiries = 0;
    let qualifiedLeads = 0;
    let pendingFollowUps = 0;
    let proposalsSent = 0;
    let activeProjects = 0;
    let completedProjects = 0;

    for (const item of inquiries) {
      byServiceMap.set(
        item.serviceOfInterest,
        (byServiceMap.get(item.serviceOfInterest) ?? 0) + 1
      );
      byCountryMap.set(
        item.country,
        (byCountryMap.get(item.country) ?? 0) + 1
      );

      if (item.status === "New Inquiry") newInquiries++;
      if (item.status === "Qualified") qualifiedLeads++;
      if (item.status === "Proposal Sent") proposalsSent++;
      if (item.status === "In Progress") activeProjects++;
      if (item.status === "Completed") completedProjects++;
      if (
        item.followUpDate &&
        item.status !== "Completed" &&
        item.status !== "Closed"
      ) {
        pendingFollowUps++;
      }
    }

    // Ensure db stays referenced
    void db;

    return {
      totalInquiries: inquiries.length,
      newInquiries,
      qualifiedLeads,
      pendingFollowUps,
      proposalsSent,
      activeProjects,
      completedProjects,
      totalReferrals: referrals.length,
      byService: Array.from(byServiceMap.entries())
        .map(([service, count]) => ({ service, count }))
        .sort((a, b) => b.count - a.count),
      byCountry: Array.from(byCountryMap.entries())
        .map(([country, count]) => ({ country, count }))
        .sort((a, b) => b.count - a.count),
    };
  }
}
