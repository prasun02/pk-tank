import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Network, ClipboardList, CircleCheck, Router } from "lucide-react";
import { getProjectBySlug } from "@/content/projects";

export function BandwidthWorkflow() {
  const steps = [
    { icon: Router, title: "Purchased capacity", text: "Record links and bandwidth packages." },
    { icon: Network, title: "Allocate bandwidth", text: "Assign purchased capacity to business destinations." },
    { icon: ClipboardList, title: "Review operations", text: "Connect the allocation scope with commercial records and reporting." },
  ];
  return (
    <div className="bandwidth-visual rounded-3xl border border-[#dce5f0] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h3 className="text-xl font-extrabold text-[#0a1d3a]">How ISP bandwidth allocation fits into an ERP</h3>
        <p className="mt-1 text-sm text-slate-600">Conceptual workflow based on the reported module scope.</p></div>
        <span className="rounded-full bg-[#e0f7f2] px-3 py-1 text-xs font-bold text-[#0f766e]">Illustrative, not live data</span>
      </div>
      <div className="capacity-steps mt-5 grid gap-3 sm:grid-cols-3">
        {steps.map(({icon:Icon,title,text}) => <div key={title} className="rounded-2xl bg-[#f5f8fc] p-4 border border-[#dce5f0]"><Icon className="h-6 w-6 text-[#1d5fff]"/><h4 className="mt-3 font-bold text-[#0a1d3a]">{title}</h4><p className="mt-1 text-xs leading-relaxed text-slate-600">{text}</p></div>)}
      </div>
      <div className="mt-5 rounded-2xl bg-[#0a1d3a] px-5 py-5 text-white">
        <div className="flex flex-wrap justify-between gap-2"><p className="text-sm font-semibold">Example purchased capacity</p><p className="text-sm font-bold">1,000 Mbps</p></div>
        <div className="capacity-meter mt-4 flex h-4 overflow-hidden rounded-full bg-white/10" aria-label="Example: 650 Mbps to destination A, 200 to destination B, 150 available"><div className="w-[65%] bg-[#3d7bff]"/><div className="w-[20%] bg-[#2dd4bf]"/><div className="w-[15%] bg-white/30"/></div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
          <div><span className="block font-bold text-lg text-[#8fb4ff]">650</span>Destination A</div><div><span className="block font-bold text-lg text-[#2dd4bf]">200</span>Destination B</div><div><span className="block font-bold text-lg">150</span>Available</div>
        </div>
        <p className="mt-3 text-[11px] text-slate-300">Sample quantities are in Mbps; no customer data or actual system measurements are shown.</p>
      </div>
    </div>
  );
}

export function PortfolioSpotlight({recruiter=false}:{recruiter?:boolean}) {
  const erp = getProjectBySlug("tmt-erp")!;
  const examples = ["stlogybd","think-tank","moner-kotha"].map(slug=>getProjectBySlug(slug)!);
  return (
    <section id="project-evidence" className="home-project-backdrop border-b border-[#dce5f0] py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4"><div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">{recruiter?"Selected implementation evidence":"Project evidence"}</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0a1d3a]">{recruiter?"Practical work behind my experience":"Business software built around real operations"}</h2>
        </div><Link href="/projects" className="text-sm font-bold text-[#1d5fff] inline-flex gap-2 items-center">View all projects <ArrowRight className="h-4 w-4"/></Link></div>
        <article className="mt-7 grid gap-0 overflow-hidden rounded-3xl border border-[#dce5f0] bg-white shadow-sm lg:grid-cols-2">
          <div className="relative min-h-[245px] sm:min-h-[350px] bg-[#e9f0fa]"><Image fill src={erp.screenshots[0].src} alt={erp.screenshots[0].alt} sizes="(max-width: 1024px) 100vw,50vw" className="object-contain p-3 sm:p-5"/></div>
          <div className="p-6 sm:p-8 lg:p-9">
            <span className="inline-flex rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800">Operational (owner reported)</span>
            <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0a1d3a]">TMT-ERP · ISP business operations</h3>
            <p className="mt-3 text-slate-600 leading-relaxed">A connected business system whose distinctive module manages bandwidth purchases and allocation alongside finance, billing, inventory and HR workflows.</p>
            <div className="mt-5 space-y-3 text-sm text-slate-700">{["A clearer view of purchased, assigned and remaining capacity","Commercial and operational workflows in one ERP scope","Business requirements, ISP workflow design, implementation and validation"].map(x=><p key={x} className="flex items-start gap-2"><CircleCheck className="h-5 w-5 text-[#0d9488] shrink-0"/>{x}</p>)}</div>
            <p className="mt-4 text-xs text-slate-500">Owner-supplied screenshots; actual production use and results have not been independently audited.</p>
            <div className="mt-6 flex flex-wrap gap-3"><Link href="/projects/tmt-erp" className="inline-flex items-center gap-2 rounded-xl bg-[#1d5fff] px-4 py-3 text-sm font-bold text-white hover:bg-[#1448d6]">Explore ERP case study <ArrowRight className="h-4 w-4"/></Link><Link href="/contact?service=Business%20Workflow%20Automation&source=/projects/tmt-erp" className="inline-flex items-center gap-2 rounded-xl border border-[#dce5f0] px-4 py-3 text-sm font-bold text-[#0a1d3a]">Discuss ISP requirements</Link></div>
          </div>
        </article>
        {!recruiter&&<div className="mt-5"><BandwidthWorkflow/></div>}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {examples.map(p=><Link key={p.slug} href={`/projects/${p.slug}`} className="group overflow-hidden rounded-2xl border border-[#dce5f0] bg-white hover:border-[#1d5fff] transition-colors">
            <div className="relative aspect-[16/10] bg-[#e9f0fa]"><Image fill src={p.screenshots[0].src} alt={p.screenshots[0].alt} sizes="(max-width: 768px) 100vw, 33vw" className="object-contain"/></div>
            <div className="p-4"><div className="flex justify-between gap-2 items-center"><span className="text-[11px] text-[#0f766e] font-semibold"><Building2 className="inline h-3 w-3 mr-1"/>Website project</span><ArrowRight className="h-4 w-4 text-[#1d5fff] group-hover:translate-x-1 transition-transform"/></div><h3 className="mt-2 font-bold text-[#0a1d3a]">{p.title}</h3><p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-3">{p.summary}</p></div>
          </Link>)}
        </div>
      </div>
    </section>
  );
}
