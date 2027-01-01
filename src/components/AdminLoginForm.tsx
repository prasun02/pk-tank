"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle, ShieldCheck } from "lucide-react";

export function AdminLoginForm({ isConfigured }: { isConfigured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md rounded-2xl border border-[#dbe4f0] bg-white p-7 sm:p-8 shadow-lg"
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0a1d3a] text-[#2dd4bf]">
          <ShieldCheck className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-lg font-bold text-[#0a1d3a]">
            PK-TANK Admin Sign In
          </h1>
          <p className="text-xs text-slate-500">
            Protected Lead Management Portal
          </p>
        </div>
      </div>

      {!isConfigured && (
        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
          Administrator credentials are not configured yet. Configure{" "}
          <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD_HASH</code>, and{" "}
          <code>ADMIN_SESSION_SECRET</code> in <code>.env.local</code> using{" "}
          <code>npm run admin:hash</code>.
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="block text-xs font-semibold text-[#0a1d3a]"
          >
            Administrator Email
          </label>
          <input
            id="admin-email"
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@pk-tank.com"
            className="mt-1.5 block w-full rounded-lg border border-[#c6d3e3] px-3.5 py-2.5 text-sm focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block text-xs font-semibold text-[#0a1d3a]"
          >
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 block w-full rounded-lg border border-[#c6d3e3] px-3.5 py-2.5 text-sm focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting || !isConfigured}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0a1d3a] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1d5fff] disabled:opacity-60 transition-colors"
      >
        <Lock className="h-4 w-4" />
        {submitting ? "Verifying..." : "Sign In to Dashboard"}
      </button>
    </form>
  );
}
