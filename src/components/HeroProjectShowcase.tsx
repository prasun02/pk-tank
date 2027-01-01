"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, CheckCircle2 } from "lucide-react";
import type { ProjectEntry } from "@/content/projects";
import { StatusBadge } from "./StatusBadge";
import { trackConversionEvent } from "@/lib/analytics";

export function HeroProjectShowcase({
  projects,
  theme = "light",
}: {
  projects: ProjectEntry[];
  theme?: "light" | "dark";
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = projects[activeIndex] ?? projects[0];

  if (!active) return null;

  const primaryShot = active.screenshots[0];
  const isLight = theme === "light";

  return (
    <div
      className={
        isLight
          ? "rounded-3xl border border-[#dce5f0] bg-white p-3.5 sm:p-4 shadow-xl shadow-slate-900/8"
          : "rounded-2xl border border-white/15 bg-[#0a1d3a]/85 p-3 sm:p-4 shadow-2xl backdrop-blur-sm"
      }
    >
      {/* Project Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Featured authentic project showcase"
        className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-3"
      >
        {projects.map((project, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={project.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveIndex(idx)}
              className={`rounded-xl px-2.5 py-2 text-left transition-all focus-ring border ${
                selected
                  ? "bg-[#0a1d3a] border-[#0a1d3a] text-white shadow-sm"
                  : isLight
                    ? "bg-[#f7f9fc] border-[#eef3f9] text-slate-600 hover:border-[#3d7bff] hover:text-[#0a1d3a]"
                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span
                className={`block font-mono text-[10px] uppercase tracking-wider ${
                  selected ? "text-[#2dd4bf]" : "opacity-75"
                }`}
              >
                0{idx + 1} · {project.status}
              </span>
              <span className="block truncate text-xs font-bold mt-0.5">
                {project.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Authentic Screenshot Viewport */}
      <div className="relative overflow-hidden rounded-2xl border border-[#dce5f0] bg-[#050f22]">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#08162e] px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2dd4bf]" />
            <span className="ml-2 text-[11px] font-mono text-slate-300 truncate max-w-[180px] sm:max-w-xs">
              {primaryShot?.title || active.title}
            </span>
          </div>
          <StatusBadge status={active.status} variant="dark" />
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#050f22]">
          {primaryShot ? (
            <Image
              key={primaryShot.src}
              src={primaryShot.src}
              alt={primaryShot.alt}
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-opacity duration-300"
            />
          ) : null}
        </div>
      </div>

      {/* Active Project Summary Bar */}
      <div
        className={`mt-3.5 rounded-2xl border p-4 ${
          isLight
            ? "border-[#eef3f9] bg-[#f7f9fc]"
            : "border-white/10 bg-white/[0.04]"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f766e]">
            <Layers className="h-3.5 w-3.5" />
            {active.serviceCategory}
          </span>
          <span className="text-[11px] text-slate-500">
            {active.screenshots.length} authentic screens verified
          </span>
        </div>

        <h2
          className={`text-base sm:text-lg font-extrabold ${
            isLight ? "text-[#0a1d3a]" : "text-white"
          }`}
        >
          {active.title}
        </h2>

        <p
          className={`mt-1 text-xs sm:text-sm leading-relaxed line-clamp-2 ${
            isLight ? "text-slate-600" : "text-slate-300"
          }`}
        >
          <span
            className={`font-semibold ${isLight ? "text-[#0a1d3a]" : "text-white"}`}
          >
            Problem solved:{" "}
          </span>
          {active.businessProblem}
        </p>

        <div
          className={`mt-3.5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t ${
            isLight ? "border-[#dce5f0]" : "border-white/10"
          }`}
        >
          <span
            className={`inline-flex items-center gap-1.5 text-xs ${
              isLight ? "text-slate-600" : "text-slate-300"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[#0d9488]" />
            Authentic capture from pk-tank.com
          </span>
          <Link
            href={`/projects/${active.slug}`}
            onClick={() =>
              trackConversionEvent("case_study_engagement", {
                slug: active.slug,
                source: "hero_showcase",
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0a1d3a] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1d5fff] transition-colors focus-ring"
          >
            Explore Relevant Work
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
