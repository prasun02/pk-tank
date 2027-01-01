import type {
  InquiryType,
  LeadStatus,
  ReferralStatus,
} from "@/lib/validation";

export interface InquiryRecord {
  id: string;
  referenceCode: string;
  inquiryType: InquiryType;
  fullName: string;
  email: string;
  companyName: string;
  country: string;
  serviceOfInterest: string;
  projectDescription: string;
  preferredContactMethod: string;
  contactHandle: string;
  budgetRange: string;
  desiredTimeline: string;
  privacyConsent: boolean;
  sourcePage: string;
  utmSource: string;
  status: LeadStatus;
  privateNotes: string;
  followUpDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ReferralRecord {
  id: string;
  referenceCode: string;
  fullName: string;
  email: string;
  organization: string;
  country: string;
  partnerType: string;
  referralDetails: string;
  preferredContactMethod: string;
  privacyConsent: boolean;
  status: ReferralStatus;
  privateNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateInquiryData {
  inquiryType: InquiryType;
  fullName: string;
  email: string;
  companyName: string;
  country: string;
  serviceOfInterest: string;
  projectDescription: string;
  preferredContactMethod: string;
  contactHandle: string;
  budgetRange: string;
  desiredTimeline: string;
  privacyConsent: boolean;
  sourcePage: string;
  utmSource: string;
}

export interface CreateReferralData {
  fullName: string;
  email: string;
  organization: string;
  country: string;
  partnerType: string;
  referralDetails: string;
  preferredContactMethod: string;
  privacyConsent: boolean;
}

export interface InquiryFilters {
  search?: string;
  service?: string;
  country?: string;
  status?: string;
  inquiryType?: string;
}

export interface DashboardSummary {
  totalInquiries: number;
  newInquiries: number;
  qualifiedLeads: number;
  pendingFollowUps: number;
  proposalsSent: number;
  activeProjects: number;
  completedProjects: number;
  totalReferrals: number;
  byService: { service: string; count: number }[];
  byCountry: { country: string; count: number }[];
}

export interface LeadRepository {
  createInquiry(data: CreateInquiryData): Promise<InquiryRecord>;
  listInquiries(filters?: InquiryFilters): Promise<InquiryRecord[]>;
  getInquiryById(id: string): Promise<InquiryRecord | null>;
  updateInquiry(
    id: string,
    patch: {
      status?: LeadStatus;
      privateNotes?: string;
      followUpDate?: string | null;
    }
  ): Promise<InquiryRecord | null>;
  createReferral(data: CreateReferralData): Promise<ReferralRecord>;
  listReferrals(): Promise<ReferralRecord[]>;
  updateReferral(
    id: string,
    patch: { status?: ReferralStatus; privateNotes?: string }
  ): Promise<ReferralRecord | null>;
  getDashboardSummary(): Promise<DashboardSummary>;
}
