"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  type ProjectEntry,
  type ProjectCategory,
  type ProjectStatus,
} from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsExplorer({ projects }: { projects: ProjectEntry[] }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ProjectCategory | "All"
  >("All");
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | "All">(
    "All"
  );

  const availableStatuses = useMemo(() => {
    return Array.from(new Set(projects.map((p) => p.status)));
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((project) => {
      if (selectedCategory !== "All" && project.category !== selectedCategory) {
        return false;
      }
      if (selectedStatus !== "All" && project.status !== selectedStatus) {
        return false;
      }
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.serviceCategory.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q)) ||
        project.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [projects, search, selectedCategory, selectedStatus]);

  const hasFilters =
    search.trim().length > 0 ||
    selectedCategory !== "All" ||
    selectedStatus !== "All";

  return (
    <div>
      {/* Search + Filters */}
      <div className="rounded-2xl border border-[#dbe4f0] bg-[#f6f8fb] p-4 sm:p-5 mb-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search projects and technologies"
              placeholder="Search projects, workflows, or technologies..."
              className="w-full rounded-lg border border-[#c6d3e3] bg-white pl-10 pr-4 py-2.5 text-sm text-[#0f1b2d] placeholder:text-slate-400 focus:border-[#1d5fff] focus:outline-none focus:ring-2 focus:ring-[#1d5fff]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Status:
            </span>
            <select
              aria-label="Filter projects by status"
              value={selectedStatus}
              onChange={(e) =>
                setSelectedStatus(e.target.value as ProjectStatus | "All")
              }
              className="rounded-lg border border-[#c6d3e3] bg-white px-3 py-2 text-xs font-semibold text-[#0a1d3a] focus:border-[#1d5fff] focus:outline-none"
            >
              <option value="All">All Statuses</option>
              {availableStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                  setSelectedStatus("All");
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[#c6d3e3] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-4 flex flex-wrap gap-2"
        >
          {(["All", ...PROJECT_CATEGORIES] as const).map((cat) => {
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors focus-ring ${
                  active
                    ? "bg-[#0a1d3a] text-white border-[#0a1d3a]"
                    : "bg-white text-slate-700 border-[#dbe4f0] hover:border-[#3d7bff] hover:text-[#1d5fff]"
                }`}
              >
                {cat}{" "}
                <span
                  className={`ml-1 text-[11px] ${
                    active ? "text-[#2dd4bf]" : "text-slate-400"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#c6d3e3] bg-[#f6f8fb] p-10 text-center">
          <p className="text-base font-bold text-[#0a1d3a]">
            No verified entries match this filter yet
          </p>
          <p className="mt-1.5 text-sm text-slate-600 max-w-lg mx-auto">
            Try a different keyword or clear your category filter to explore all available project records.
          </p>
        </div>
      )}
    </div>
  );
}
