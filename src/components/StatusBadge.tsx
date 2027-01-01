import type { ProjectStatus } from "@/content/projects";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  "Operational (owner reported)": "bg-emerald-50 text-emerald-800 border-emerald-200",
  Live: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Prototype: "bg-[#f0fdfa] text-[#0f766e] border-[#99f6e4]",
  Demonstration: "bg-[#eef4ff] text-[#1448d6] border-[#bfdbfe]",
  "Private Preview": "bg-amber-50 text-amber-800 border-amber-200",
  "Previously Deployed": "bg-slate-100 text-slate-700 border-slate-200",
  "Availability Unverified": "bg-slate-100 text-slate-600 border-slate-200",
};

const DARK_STATUS_STYLES: Record<ProjectStatus, string> = {
  "Operational (owner reported)": "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  Live: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  Prototype: "bg-teal-500/15 text-teal-200 border-teal-400/30",
  Demonstration: "bg-blue-500/15 text-blue-200 border-blue-400/30",
  "Private Preview": "bg-amber-500/15 text-amber-200 border-amber-400/30",
  "Previously Deployed": "bg-white/10 text-slate-200 border-white/20",
  "Availability Unverified": "bg-white/10 text-slate-300 border-white/20",
};

export function StatusBadge({
  status,
  variant = "light",
}: {
  status: ProjectStatus;
  variant?: "light" | "dark";
}) {
  const styles =
    variant === "dark" ? DARK_STATUS_STYLES[status] : STATUS_STYLES[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
}
