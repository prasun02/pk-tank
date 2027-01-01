"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectEntry } from "@/content/projects";
import { StatusBadge } from "./StatusBadge";
import { trackConversionEvent } from "@/lib/analytics";

export function HeroProjectShowcase({projects,theme="light"}:{projects:ProjectEntry[];theme?:"light"|"dark"}) {
  const [activeIndex,setActiveIndex]=useState(0);
  const active=projects[activeIndex]??projects[0];
  if(!active)return null;
  const shot=active.screenshots[0];
  const move=(offset:number)=>setActiveIndex((activeIndex+offset+projects.length)%projects.length);
  return (
    <div className={`hero-project-frame relative rounded-[26px] border p-3 sm:p-4 shadow-xl ${theme==="dark"?"border-white/20 bg-[#0a1d3a] text-white":"border-[#bed0eb] bg-white/90"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-3">
        <span className="text-xs font-bold text-[#0d776e]">Selected implementation</span>
        <StatusBadge status={active.status} variant={theme}/>
      </div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#cbdbea] bg-[#eaf1f9]">
        {shot&&<Image key={shot.src} src={shot.src} alt={shot.alt} fill priority={activeIndex===0} sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain"/>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-3">
        <div aria-live="polite" className="min-w-0 flex-1">
          <p className="text-xs font-semibold text-[#0d776e]">{active.serviceCategory}</p>
          <h2 className={`mt-1 text-lg font-extrabold leading-snug ${theme==="dark"?"text-white":"text-[#102d51]"}`}>{active.title}</h2>
          <Link href={`/projects/${active.slug}`} onClick={()=>trackConversionEvent("case_study_engagement",{slug:active.slug,source:"hero_showcase"})} className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#1d5fff] focus-ring">View case study <ArrowRight className="h-3.5 w-3.5"/></Link>
        </div>
        <div className="flex items-center gap-2" aria-label="Project navigation">
          <button type="button" aria-label="Previous project" onClick={()=>move(-1)} className="grid size-9 place-items-center rounded-full border border-[#bcd2e9] bg-white text-[#1a4d92] hover:bg-[#e7f0ff] focus-ring"><ChevronLeft className="size-4"/></button>
          <span className="text-xs font-semibold tabular-nums">{activeIndex+1} / {projects.length}</span>
          <button type="button" aria-label="Next project" onClick={()=>move(1)} className="grid size-9 place-items-center rounded-full border border-[#bcd2e9] bg-white text-[#1a4d92] hover:bg-[#e7f0ff] focus-ring"><ChevronRight className="size-4"/></button>
        </div>
      </div>
    </div>
  );
}
