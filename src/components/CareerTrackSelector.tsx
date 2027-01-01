"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Globe2, Layers } from "lucide-react";
import type { CareerTrack } from "@/content/profile";
import { PROJECTS } from "@/content/projects";

export function CareerTrackSelector({ tracks }: { tracks: CareerTrack[] }) {
  const [activeId, setActiveId] = useState(tracks[0]?.id ?? "");
  const active = tracks.find((t) => t.id === activeId) ?? tracks[0];

  if (!active) return null;

  const matchingProjects = active.relatedProjectSlugs
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="rounded-2xl border border-[#dbe4f0] bg-white shadow-sm overflow-hidden">
      {/* Track Tabs */}
      <div className="border-b border-[#dbe4f0] bg-[#f6f8fb] p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0d9488] mb-3">
          Select a Target Remote Career Track
        </p>
        <div
          role="tablist"
          aria-label="Career track selector"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
        >
          {tracks.map((track) => {
            const selected = track.id === active.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(track.id)}
                className={`rounded-xl px-4 py-3 text-left text-sm font-semibold border transition-all focus-ring ${
                  selected
                    ? "bg-[#0a1d3a] text-white border-[#0a1d3a] shadow-sm"
                    : "bg-white text-[#0a1d3a] border-[#dbe4f0] hover:border-[#1d5fff] hover:text-[#1d5fff]"
                }`}
              >
                {track.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Track Detail Panel */}
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-xl sm:text-2xl font-bold text-[#0a1d3a]">
            {active.title}
          </h3>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0fdfa] border border-[#99f6e4] px-3 py-1 text-xs font-semibold text-[#0f766e]">
            <Globe2 className="h-3.5 w-3.5" />
            {active.remoteReadiness}
          </span>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-slate-700 max-w-3xl">
          {active.summary}
        </p>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Highlighted Skills */}
          <div className="rounded-xl border border-[#eef2f7] bg-[#f6f8fb] p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Relevant Technical &amp; Operational Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {active.highlightedSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-[#dbe4f0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0a1d3a]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Relevant Experience */}
          <div className="rounded-xl border border-[#eef2f7] bg-[#f6f8fb] p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Verified Experience Alignment
            </h4>
            <ul className="space-y-2.5">
              {active.relevantExperienceAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#0d9488] shrink-0 mt-0.5" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Relevant Projects for this Track */}
        <div className="mt-7 pt-6 border-t border-[#eef2f7]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Relevant Case Studies &amp; Work Evidence
          </h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {matchingProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group rounded-xl border border-[#dbe4f0] bg-white p-4 hover:border-[#1d5fff] transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#0d9488] font-semibold">
                  <span className="inline-flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5" />
                    {project.status}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#1d5fff]" />
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#0a1d3a] group-hover:text-[#1d5fff]">
                  {project.title}
                </p>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                  {project.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
