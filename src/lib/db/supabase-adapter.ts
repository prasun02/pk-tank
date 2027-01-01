import crypto from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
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

function getSupabaseAdmin(): SupabaseClient {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) {
    throw new Error(
      "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required when DATABASE_PROVIDER=supabase."
    );
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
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

export class SupabaseLeadRepository implements LeadRepository {
  async createInquiry(data: CreateInquiryData): Promise<InquiryRecord> {
    const supabase = getSupabaseAdmin();
    const { data: inserted, error } = await supabase
      .from("inquiries")
      .insert({
        reference_code: generateReferenceCode("PKT"),
        inquiry_type: data.inquiryType,
        full_name: data.fullName,
        email: data.email,
        company_name: data.companyName,
        country: data.country,
        service_of_interest: data.serviceOfInterest,
        project_description: data.projectDescription,
        preferred_contact_method: data.preferredContactMethod,
        contact_handle: data.contactHandle,
        budget_range: data.budgetRange,
        desired_timeline: data.desiredTimeline,
        privacy_consent: data.privacyConsent,
        source_page: data.sourcePage,
        utm_source: data.utmSource,
      })
      .select("*")
      .single();

    if (error || !inserted) {
      throw new Error(error?.message || "Failed to persist inquiry to Supabase.");
    }
    return mapInquiryRow(inserted as Record<string, unknown>);
  }

  async listInquiries(filters: InquiryFilters = {}): Promise<InquiryRecord[]> {
    const supabase = getSupabaseAdmin();
    let query = supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (filters.service && filters.service !== "all") {
      query = query.eq("service_of_interest", filters.service);
    }
    if (filters.country && filters.country !== "all") {
      query = query.ilike("country", filters.country);
    }
    if (filters.status && filters.status !== "all") {
      query = query.eq("status", filters.status);
    }
    if (filters.inquiryType && filters.inquiryType !== "all") {
      query = query.eq("inquiry_type", filters.inquiryType);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(error.message);
    }

    let records = (data ?? []).map((r) =>
      mapInquiryRow(r as Record<string, unknown>)
    );

    if (filters.search && filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      records = records.filter(
        (r) =>
          r.fullName.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.companyName.toLowerCase().includes(q) ||
          r.referenceCode.toLowerCase().includes(q) ||
          r.projectDescription.toLowerCase().includes(q) ||
          r.country.toLowerCase().includes(q)
      );
    }

    return records;
  }

  async getInquiryById(id: string): Promise<InquiryRecord | null> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("inquiries")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error || !data) return null;
    return mapInquiryRow(data as Record<string, unknown>);
  }

  async updateInquiry(
    id: string,
    patch: {
      status?: LeadStatus;
      privateNotes?: string;
      followUpDate?: string | null;
    }
  ): Promise<InquiryRecord | null> {
    const supabase = getSupabaseAdmin();
    const updatePayload: Record<string, unknown> = {};
    if (patch.status !== undefined) updatePayload.status = patch.status;
    if (patch.privateNotes !== undefined) {
      updatePayload.private_notes = patch.privateNotes;
    }
    if (patch.followUpDate !== undefined) {
      updatePayload.follow_up_date = patch.followUpDate || null;
    }

    const { data, error } = await supabase
      .from("inquiries")
      .update(updatePayload)
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error || !data) return null;
    return mapInquiryRow(data as Record<string, unknown>);
  }

  async createReferral(data: CreateReferralData): Promise<ReferralRecord> {
    const supabase = getSupabaseAdmin();
    const { data: inserted, error } = await supabase
      .from("referral_inquiries")
      .insert({
        reference_code: generateReferenceCode("REF"),
        full_name: data.fullName,
        email: data.email,
        organization: data.organization,
        country: data.country,
        partner_type: data.partnerType,
        referral_details: data.referralDetails,
        preferred_contact_method: data.preferredContactMethod,
        privacy_consent: data.privacyConsent,
      })
      .select("*")
      .single();

    if (error || !inserted) {
      throw new Error(
        error?.message || "Failed to persist referral inquiry to Supabase."
      );
    }
    return mapReferralRow(inserted as Record<string, unknown>);
  }

  async listReferrals(): Promise<ReferralRecord[]> {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("referral_inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => mapReferralRow(r as Record<string, unknown>));
  }

  async updateReferral(
    id: string,
    patch: { status?: ReferralStatus; privateNotes?: string }
  ): Promise<ReferralRecord | null> {
    const supabase = getSupabaseAdmin();
    const updatePayload: Record<string, unknown> = {};
    if (patch.status !== undefined) updatePayload.status = patch.status;
    if (patch.privateNotes !== undefined) {
      updatePayload.private_notes = patch.privateNotes;
    }

    const { data, error } = await supabase
      .from("referral_inquiries")
      .update(updatePayload)
      .eq("id", id)
      .select("*")
      .maybeSingle();

    if (error || !data) return null;
    return mapReferralRow(data as Record<string, unknown>);
  }

  async getDashboardSummary(): Promise<DashboardSummary> {
    const [inquiries, referrals] = await Promise.all([
      this.listInquiries(),
      this.listReferrals(),
    ]);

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
