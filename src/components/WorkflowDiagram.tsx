import { SITE_CONFIG } from "@/content/site";

export function WorkflowDiagram({
  dark = false,
}: {
  dark?: boolean;
}) {
  return (
    <div className="relative">
      {/* Desktop horizontal connector */}
      <div
        aria-hidden="true"
        className={`hidden lg:block absolute top-7 left-10 right-10 h-0.5 ${
          dark ? "bg-white/15" : "bg-[#dbe4f0]"
        }`}
      />
      <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {SITE_CONFIG.processSteps.map((item) => (
          <li
            key={item.step}
            className={`relative rounded-xl border p-5 ${
              dark
                ? "border-white/15 bg-[#0a1d3a]/80 text-white"
                : "border-[#dbe4f0] bg-white text-[#0a1d3a] shadow-sm"
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1d5fff] font-mono text-sm font-bold text-white shadow-sm">
                {item.step}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#14b8a6]" />
            </div>
            <h3
              className={`text-sm font-bold ${
                dark ? "text-white" : "text-[#0a1d3a]"
              }`}
            >
              {item.title}
            </h3>
            <p
              className={`mt-2 text-xs leading-relaxed ${
                dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
