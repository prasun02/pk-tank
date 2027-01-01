"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  LogOut,
  Search,
  RefreshCw,
  CheckCircle2,
  Calendar,
  Building2,
  Globe,
  FileText,
  Handshake,
  BarChart3,
} from "lucide-react";
import type {
  DashboardSummary,
  InquiryRecord,
  ReferralRecord,
} from "@/lib/db/types";
import {
  LEAD_STATUSES,
  REFERRAL_STATUSES,
  type LeadStatus,
  type ReferralStatus,
} from "@/lib/validation";
import { SERVICE_INQUIRY_OPTIONS } from "@/content/site";

export function AdminDashboardClient({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"inquiries" | "referrals">(
    "inquiries"
  );
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [referrals, setReferrals] = useState<ReferralRecord[]>([]);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState("");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  // Selected inquiry drawer/editor state
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState<LeadStatus>("New Inquiry");
  const [editNotes, setEditNotes] = useState("");
  const [editFollowUp, setEditFollowUp] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (serviceFilter !== "all") params.set("service", serviceFilter);
      if (countryFilter !== "all") params.set("country", countryFilter);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (typeFilter !== "all") params.set("type", typeFilter);

      const [inqRes, refRes] = await Promise.all([
        fetch(`/api/admin/inquiries?${params.toString()}`, {
          cache: "no-store",
        }),
        fetch("/api/admin/referrals", { cache: "no-store" }),
      ]);

      if (inqRes.status === 401 || refRes.status === 401) {
        router.push("/admin/login");
        return;
      }

      if (!inqRes.ok || !refRes.ok) {
        throw new Error("Failed to load lead records.");
      }

      const inqJson = await inqRes.json();
      const refJson = await refRes.json();

      setInquiries(inqJson.inquiries ?? []);
      setSummary(inqJson.summary ?? null);
      setReferrals(refJson.referrals ?? []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  }, [search, serviceFilter, countryFilter, statusFilter, typeFilter, router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const selectedInquiry = inquiries.find((i) => i.id === selectedId) ?? null;

  function openEditor(record: InquiryRecord) {
    setSelectedId(record.id);
    setEditStatus(record.status);
    setEditNotes(record.privateNotes);
    setEditFollowUp(record.followUpDate ?? "");
    setSaveMessage(null);
  }

  async function handleSaveInquiry(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedInquiry) return;
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch(`/api/admin/inquiries/${selectedInquiry.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: editStatus,
          privateNotes: editNotes,
          followUpDate: editFollowUp || null,
        }),
      });
      if (!res.ok) {
        throw new Error("Failed to update inquiry.");
      }
      setSaveMessage("Lead updated successfully.");
      await loadData();
    } catch {
      setSaveMessage("Error saving update. Please retry.");
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateReferralStatus(
    id: string,
    status: ReferralStatus
  ) {
    const res = await fetch(`/api/admin/referrals/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await loadData();
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const uniqueCountries = summary?.byCountry.map((c) => c.country) ?? [];

  return (
    <div className="min-h-[80vh] bg-[#f6f8fb] py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0d9488]">
              Protected Administration
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0a1d3a]">
              PK-TANK Lead Management Dashboard
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Signed in as <span className="font-semibold">{adminEmail}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c6d3e3] bg-white px-3.5 py-2 text-xs font-semibold text-[#0a1d3a] hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.assign("/api/admin/inquiries/export");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0d9488] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0f766e]"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0a1d3a] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#10294e]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary KPI Cards */}
        {summary && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 mb-8">
            {[
              { label: "Total Inquiries", value: summary.totalInquiries },
              { label: "New Inquiries", value: summary.newInquiries, accent: "text-[#1d5fff]" },
              { label: "Qualified Leads", value: summary.qualifiedLeads, accent: "text-[#0d9488]" },
              { label: "Pending Follow-Ups", value: summary.pendingFollowUps, accent: "text-amber-700" },
              { label: "Proposals Sent", value: summary.proposalsSent },
              { label: "Active Projects", value: summary.activeProjects, accent: "text-emerald-700" },
              { label: "Completed", value: summary.completedProjects },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-[#dbe4f0] bg-white p-4 shadow-sm"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {kpi.label}
                </p>
                <p
                  className={`mt-1.5 text-2xl font-bold ${
                    kpi.accent || "text-[#0a1d3a]"
                  }`}
                >
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Basic Lead Analytics */}
        {summary && summary.totalInquiries > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 mb-8">
            <div className="rounded-xl border border-[#dbe4f0] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 className="h-4 w-4 text-[#1d5fff]" />
                <h2 className="text-sm font-bold text-[#0a1d3a]">
                  Inquiries by Service
                </h2>
              </div>
              <div className="space-y-2.5">
                {summary.byService.map((row) => {
                  const pct = Math.round(
                    (row.count / summary.totalInquiries) * 100
                  );
                  return (
                    <div key={row.service}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-slate-700">
                          {row.service}
                        </span>
                        <span className="font-mono text-slate-600">
                          {row.count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#eef2f7] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1d5fff]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#dbe4f0] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="h-4 w-4 text-[#0d9488]" />
                <h2 className="text-sm font-bold text-[#0a1d3a]">
                  Inquiries by Country
                </h2>
              </div>
              <div className="space-y-2.5">
                {summary.byCountry.slice(0, 6).map((row) => {
                  const pct = Math.round(
                    (row.count / summary.totalInquiries) * 100
                  );
                  return (
                    <div key={row.country}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-slate-700">
                          {row.country}
                        </span>
                        <span className="font-mono text-slate-600">
                          {row.count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#eef2f7] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#0d9488]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tabs: Client Inquiries vs Referral Partners */}
        <div className="flex items-center gap-2 mb-5">
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold border ${
              activeTab === "inquiries"
                ? "bg-[#0a1d3a] text-white border-[#0a1d3a]"
                : "bg-white text-slate-700 border-[#dbe4f0]"
            }`}
          >
            <FileText className="h-4 w-4" />
            Client &amp; Recruiter Inquiries ({inquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("referrals")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold border ${
              activeTab === "referrals"
                ? "bg-[#0a1d3a] text-white border-[#0a1d3a]"
                : "bg-white text-slate-700 border-[#dbe4f0]"
            }`}
          >
            <Handshake className="h-4 w-4" />
            Referral Partners ({referrals.length})
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        {activeTab === "inquiries" ? (
          <>
            {/* Search & Filters */}
            <div className="rounded-xl border border-[#dbe4f0] bg-white p-4 mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative lg:col-span-2">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email, company, or ref ID..."
                  className="w-full rounded-lg border border-[#c6d3e3] pl-9 pr-3 py-2 text-xs focus:border-[#1d5fff] focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter by service"
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="rounded-lg border border-[#c6d3e3] bg-white px-3 py-2 text-xs font-medium"
              >
                <option value="all">All Services</option>
                {SERVICE_INQUIRY_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-[#c6d3e3] bg-white px-3 py-2 text-xs font-medium"
              >
                <option value="all">All Statuses</option>
                {LEAD_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              <div className="flex gap-2">
                <select
                  aria-label="Filter by country"
                  value={countryFilter}
                  onChange={(e) => setCountryFilter(e.target.value)}
                  className="flex-1 rounded-lg border border-[#c6d3e3] bg-white px-2.5 py-2 text-xs font-medium"
                >
                  <option value="all">All Countries</option>
                  {uniqueCountries.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by inquiry type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="rounded-lg border border-[#c6d3e3] bg-white px-2.5 py-2 text-xs font-medium"
                >
                  <option value="all">All Types</option>
                  <option value="client">Client</option>
                  <option value="consultation">Review</option>
                  <option value="recruiter">Recruiter</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Inquiries Table */}
              <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#dbe4f0] bg-white shadow-sm">
                {loading ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    Loading inquiries...
                  </div>
                ) : inquiries.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">
                    No inquiries found matching the current filters.
                  </div>
                ) : (
                  <div className="divide-y divide-[#eef2f7]">
                    {inquiries.map((inq) => {
                      const active = inq.id === selectedId;
                      return (
                        <button
                          key={inq.id}
                          type="button"
                          onClick={() => openEditor(inq)}
                          className={`w-full text-left p-4 transition-colors ${
                            active ? "bg-[#eef4ff]" : "hover:bg-[#f6f8fb]"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#1d5fff]">
                                {inq.referenceCode}
                              </span>
                              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-600">
                                {inq.inquiryType}
                              </span>
                            </div>
                            <span className="rounded-full bg-[#f0fdfa] border border-[#99f6e4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0f766e]">
                              {inq.status}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-bold text-[#0a1d3a]">
                            {inq.fullName}{" "}
                            {inq.companyName ? (
                              <span className="font-normal text-slate-500">
                                · {inq.companyName}
                              </span>
                            ) : null}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                            <span>{inq.serviceOfInterest}</span>
                            <span>{inq.country}</span>
                            {inq.followUpDate && (
                              <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
                                <Calendar className="h-3 w-3" />
                                Follow-up: {inq.followUpDate}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Detail & Notes Panel */}
              <div className="lg:col-span-5">
                {selectedInquiry ? (
                  <form
                    onSubmit={handleSaveInquiry}
                    className="rounded-xl border border-[#dbe4f0] bg-white p-5 shadow-sm sticky top-20"
                  >
                    <div className="flex items-center justify-between border-b border-[#eef2f7] pb-3 mb-4">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#1d5fff]">
                          {selectedInquiry.referenceCode}
                        </span>
                        <h3 className="text-base font-bold text-[#0a1d3a]">
                          {selectedInquiry.fullName}
                        </h3>
                      </div>
                      <span className="text-[11px] text-slate-500">
                        {new Date(selectedInquiry.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <dl className="grid grid-cols-2 gap-3 text-xs mb-4">
                      <div>
                        <dt className="text-slate-500">Email</dt>
                        <dd className="font-semibold text-[#0a1d3a] break-all">
                          {selectedInquiry.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Company</dt>
                        <dd className="font-semibold text-[#0a1d3a] flex items-center gap-1">
                          <Building2 className="h-3 w-3 text-slate-400" />
                          {selectedInquiry.companyName || "—"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Country</dt>
                        <dd className="font-semibold text-[#0a1d3a]">
                          {selectedInquiry.country}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Preferred Contact</dt>
                        <dd className="font-semibold text-[#0a1d3a]">
                          {selectedInquiry.preferredContactMethod}
                          {selectedInquiry.contactHandle
                            ? ` (${selectedInquiry.contactHandle})`
                            : ""}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Budget / Timeline</dt>
                        <dd className="font-semibold text-[#0a1d3a]">
                          {selectedInquiry.budgetRange || "—"} /{" "}
                          {selectedInquiry.desiredTimeline || "—"}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Source</dt>
                        <dd className="font-semibold text-[#0a1d3a]">
                          {selectedInquiry.sourcePage || "Direct"}
                          {selectedInquiry.utmSource
                            ? ` (${selectedInquiry.utmSource})`
                            : ""}
                        </dd>
                      </div>
                    </dl>

                    <div className="rounded-lg bg-[#f6f8fb] border border-[#eef2f7] p-3 mb-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        Submitted Requirements
                      </p>
                      <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">
                        {selectedInquiry.projectDescription}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label
                          htmlFor="admin-status"
                          className="block text-xs font-semibold text-[#0a1d3a]"
                        >
                          Lead Status
                        </label>
                        <select
                          id="admin-status"
                          value={editStatus}
                          onChange={(e) =>
                            setEditStatus(e.target.value as LeadStatus)
                          }
                          className="mt-1 w-full rounded-lg border border-[#c6d3e3] bg-white px-3 py-2 text-xs font-semibold"
                        >
                          {LEAD_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="admin-followup"
                          className="block text-xs font-semibold text-[#0a1d3a]"
                        >
                          Follow-Up Date
                        </label>
                        <input
                          id="admin-followup"
                          type="date"
                          value={editFollowUp}
                          onChange={(e) => setEditFollowUp(e.target.value)}
                          className="mt-1 w-full rounded-lg border border-[#c6d3e3] px-3 py-2 text-xs"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="admin-notes"
                          className="block text-xs font-semibold text-[#0a1d3a]"
                        >
                          Private Internal Notes
                        </label>
                        <textarea
                          id="admin-notes"
                          rows={4}
                          value={editNotes}
                          onChange={(e) => setEditNotes(e.target.value)}
                          placeholder="Record discovery notes, scope questions, or proposal details..."
                          className="mt-1 w-full rounded-lg border border-[#c6d3e3] px-3 py-2 text-xs"
                        />
                      </div>
                    </div>

                    {saveMessage && (
                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        {saveMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={saving}
                      className="mt-4 w-full rounded-lg bg-[#1d5fff] py-2.5 text-xs font-semibold text-white hover:bg-[#1448d6] disabled:opacity-60"
                    >
                      {saving ? "Saving..." : "Save Lead Updates"}
                    </button>
                  </form>
                ) : (
                  <div className="rounded-xl border border-dashed border-[#c6d3e3] bg-white p-8 text-center text-sm text-slate-500">
                    Select an inquiry from the list to view full details, update
                    pipeline status, record a follow-up date, or add private
                    notes.
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          /* Referral Partners Tab */
          <div className="overflow-hidden rounded-xl border border-[#dbe4f0] bg-white shadow-sm">
            {referrals.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No referral or partnership inquiries recorded yet.
              </div>
            ) : (
              <div className="divide-y divide-[#eef2f7]">
                {referrals.map((ref) => (
                  <div
                    key={ref.id}
                    className="p-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#0d9488]">
                          {ref.referenceCode}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                          {ref.partnerType}
                        </span>
                        <span className="text-xs text-slate-500">
                          {ref.country}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-bold text-[#0a1d3a]">
                        {ref.fullName}{" "}
                        {ref.organization ? `· ${ref.organization}` : ""}
                      </p>
                      <p className="text-xs text-slate-600">{ref.email}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-700">
                        {ref.referralDetails}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <select
                        aria-label={`Status for ${ref.fullName}`}
                        value={ref.status}
                        onChange={(e) =>
                          handleUpdateReferralStatus(
                            ref.id,
                            e.target.value as ReferralStatus
                          )
                        }
                        className="rounded-lg border border-[#c6d3e3] bg-white px-3 py-1.5 text-xs font-semibold"
                      >
                        {REFERRAL_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
