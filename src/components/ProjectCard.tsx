import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, ImageIcon } from "lucide-react";
import type { ProjectEntry } from "@/content/projects";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project }: { project: ProjectEntry }) {
  const cover = project.screenshots[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#dbe4f0] bg-white shadow-sm transition-all hover:border-[#3d7bff] hover:shadow-md">
      {/* Thumbnail */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0a1d3a] border-b border-[#eef2f7]"
      >
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0a1d3a] to-[#10294e] px-6 text-center">
            <Layers className="h-8 w-8 text-[#2dd4bf]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              {project.category}
            </span>
            <span className="text-[11px] text-slate-400">
              Verified Experience Record
            </span>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <StatusBadge status={project.status} />
        </div>
        {project.screenshots.length > 0 && (
          <div className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-[#050f22]/80 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            <ImageIcon className="h-3 w-3 text-[#2dd4bf]" />
            {project.screenshots.length} screens
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0d9488]">
          {project.category}
        </span>

        <h3 className="mt-1.5 text-lg font-bold text-[#0a1d3a] group-hover:text-[#1d5fff] transition-colors">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-[#f6f8fb] border border-[#eef2f7] px-2 py-0.5 text-[11px] font-medium text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#eef2f7] mt-5">
          <span className="text-xs text-slate-500">{project.serviceCategory}</span>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#1d5fff] hover:text-[#1448d6]"
          >
            Case Study
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
