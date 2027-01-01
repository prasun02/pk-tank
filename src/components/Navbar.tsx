"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Headphones,
  Workflow,
  Globe,
  Cpu,
  Building2,
  Wifi,
  Briefcase,
  ClipboardCheck,
} from "lucide-react";
import { SERVICES } from "@/content/services";
import { INDUSTRIES } from "@/content/industries";

const SERVICE_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "technical-support-systems": Headphones,
  "business-workflow-automation": Workflow,
  "corporate-website-development": Globe,
  "ai-it-operations-support": Cpu,
};

const INDUSTRY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  "it-service-centers": Building2,
  "internet-service-providers": Wifi,
  "small-and-medium-businesses": Briefcase,
};

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#dce5f0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          aria-label="PK-TANK Home"
          className="flex items-center gap-3 group focus-ring rounded-lg"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#1d5fff] bg-[#0a1d3a] text-sm font-extrabold tracking-tight text-white shadow-xs group-hover:border-[#0d9488] transition-colors">
            PK
          </span>
          <div className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-wide text-[#0a1d3a]">
              PK-TANK
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500">
              Technology &amp; Operations Solutions
            </span>
          </div>
        </Link>

        {/* Desktop Primary Navigation: Home | Services | Projects | Insights | Experience | Contact */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          <Link
            href="/"
            className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors focus-ring ${
              isActive("/")
                ? "text-[#1d5fff] bg-[#eef4ff]"
                : "text-slate-700 hover:text-[#0a1d3a] hover:bg-[#f7f9fc]"
            }`}
          >
            Home
          </Link>

          {/* Services + Industry Solutions Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-lg transition-colors focus-ring ${
                isActive("/services") || isActive("/industries")
                  ? "text-[#1d5fff] bg-[#eef4ff]"
                  : "text-slate-700 hover:text-[#0a1d3a] hover:bg-[#f7f9fc]"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  servicesOpen ? "rotate-180 text-[#0d9488]" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full mt-2 w-[660px] -translate-x-1/2 rounded-2xl border border-[#dce5f0] bg-white p-5 shadow-2xl text-[#0f1b2d]">
                <div className="grid grid-cols-12 gap-5">
                  <div className="col-span-7">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                        Core Technology Services
                      </p>
                      <Link
                        href="/services"
                        className="text-xs font-bold text-[#1d5fff] hover:underline"
                      >
                        View all →
                      </Link>
                    </div>
                    <div className="space-y-1.5">
                      {SERVICES.map((service) => {
                        const Icon = SERVICE_ICONS[service.slug] || Workflow;
                        return (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-[#f7f9fc] transition-colors group"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eef4ff] text-[#1d5fff] group-hover:bg-[#1d5fff] group-hover:text-white transition-colors">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div>
                              <span className="block text-sm font-bold text-[#0a1d3a] group-hover:text-[#1d5fff]">
                                {service.title}
                              </span>
                              <span className="block text-xs text-slate-600 line-clamp-1">
                                {service.tagline}
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="col-span-5 border-l border-[#eef3f9] pl-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Industry Solutions
                        </p>
                        <Link
                          href="/industries"
                          className="text-xs font-bold text-[#1d5fff] hover:underline"
                        >
                          All →
                        </Link>
                      </div>
                      <div className="space-y-1.5">
                        {INDUSTRIES.map((industry) => {
                          const Icon =
                            INDUSTRY_ICONS[industry.slug] || Building2;
                          return (
                            <Link
                              key={industry.slug}
                              href={`/industries/${industry.slug}`}
                              className="flex items-center gap-2.5 rounded-xl p-2 hover:bg-[#f7f9fc] transition-colors group"
                            >
                              <Icon className="h-4 w-4 text-[#0d9488] shrink-0" />
                              <span className="text-sm font-semibold text-[#0a1d3a] group-hover:text-[#1d5fff]">
                                {industry.title}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <Link
                      href="/consultation"
                      className="mt-4 flex items-center gap-2.5 rounded-xl bg-[#f0fdfa] border border-[#ccfbf1] p-3 hover:border-[#0d9488] transition-colors"
                    >
                      <ClipboardCheck className="h-4 w-4 text-[#0f766e] shrink-0" />
                      <div>
                        <span className="block text-xs font-bold text-[#0a1d3a]">
                          Process Improvement Review
                        </span>
                        <span className="block text-[11px] text-slate-600">
                          Request a workflow review
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/projects"
            className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors focus-ring ${
              isActive("/projects")
                ? "text-[#1d5fff] bg-[#eef4ff]"
                : "text-slate-700 hover:text-[#0a1d3a] hover:bg-[#f7f9fc]"
            }`}
          >
            Projects
          </Link>
          <Link
            href="/insights"
            className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors focus-ring ${
              isActive("/insights")
                ? "text-[#1d5fff] bg-[#eef4ff]"
                : "text-slate-700 hover:text-[#0a1d3a] hover:bg-[#f7f9fc]"
            }`}
          >
            Insights
          </Link>
          <Link
            href="/experience"
            className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors focus-ring ${
              isActive("/experience")
                ? "text-[#1d5fff] bg-[#eef4ff]"
                : "text-slate-700 hover:text-[#0a1d3a] hover:bg-[#f7f9fc]"
            }`}
          >
            Experience
          </Link>
          <Link
            href="/contact"
            className={`px-3 py-2 text-sm font-semibold rounded-lg transition-colors focus-ring ${
              isActive("/contact")
                ? "text-[#1d5fff] bg-[#eef4ff]"
                : "text-slate-700 hover:text-[#0a1d3a] hover:bg-[#f7f9fc]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/consultation"
            className="rounded-xl px-3.5 py-2 text-xs font-bold text-[#0a1d3a] hover:bg-[#f7f9fc] transition-colors focus-ring"
          >
            Request a Demo
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1d5fff] px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-[#1448d6] transition-colors focus-ring"
          >
            Discuss Your Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#dce5f0] p-2 text-[#0a1d3a] hover:bg-[#f7f9fc] focus-ring"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#dce5f0] bg-white px-4 pb-6 pt-4 text-[#0a1d3a] shadow-xl"
        >
          <div className="space-y-1">
            <Link
              href="/"
              className="block rounded-xl px-3 py-2.5 text-base font-semibold hover:bg-[#f7f9fc]"
            >
              Home
            </Link>

            <div className="pt-2 pb-1 px-3 text-xs font-bold uppercase tracking-wider text-[#0f766e]">
              Services
            </div>
            <Link
              href="/services"
              className="block rounded-xl px-3 py-2 text-sm font-bold text-[#0a1d3a] hover:bg-[#f7f9fc]"
            >
              All Technology Services &amp; Packages
            </Link>
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="block rounded-xl px-5 py-2 text-sm text-slate-600 hover:bg-[#f7f9fc] hover:text-[#1d5fff]"
              >
                {service.title}
              </Link>
            ))}

            <div className="pt-3 pb-1 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Industry Solutions
            </div>
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="block rounded-xl px-5 py-2 text-sm text-slate-600 hover:bg-[#f7f9fc] hover:text-[#1d5fff]"
              >
                {industry.title}
              </Link>
            ))}

            <div className="border-t border-[#eef3f9] my-2 pt-2 space-y-1">
              <Link
                href="/projects"
                className="block rounded-xl px-3 py-2.5 text-base font-semibold hover:bg-[#f7f9fc]"
              >
                Projects &amp; Case Studies
              </Link>
              <Link
                href="/insights"
                className="block rounded-xl px-3 py-2.5 text-base font-semibold hover:bg-[#f7f9fc]"
              >
                Insights &amp; Guides
              </Link>
              <Link
                href="/experience"
                className="block rounded-xl px-3 py-2.5 text-base font-semibold hover:bg-[#f7f9fc]"
              >
                Experience &amp; Career Profile
              </Link>
              <Link
                href="/consultation"
                className="block rounded-xl px-3 py-2.5 text-base font-semibold hover:bg-[#f7f9fc]"
              >
                Request a Demo / Workflow Review
              </Link>
              <Link
                href="/partners"
                className="block rounded-xl px-3 py-2.5 text-base font-semibold hover:bg-[#f7f9fc]"
              >
                Referrals &amp; Partnerships
              </Link>
              <Link
                href="/contact"
                className="block rounded-xl px-3 py-2.5 text-base font-semibold hover:bg-[#f7f9fc]"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#eef3f9] flex flex-col gap-2.5">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d5fff] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1448d6]"
            >
              Discuss Your Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-center text-xs text-slate-500">
              Bangladesh • Remote Worldwide
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
