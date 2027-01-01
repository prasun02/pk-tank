"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Calculator, ArrowRight, Info, Clock } from "lucide-react";
import { calculateEfficiencyEstimate } from "@/lib/calculator";

export function EfficiencyCalculator() {
  const [employees, setEmployees] = useState(5);
  const [dailyManualMinutes, setDailyManualMinutes] = useState(45);
  const [monthlyWorkingDays, setMonthlyWorkingDays] = useState(22);
  const [assumedSavingsPercent, setAssumedSavingsPercent] = useState(35);

  const result = useMemo(
    () =>
      calculateEfficiencyEstimate({
        employees,
        dailyManualMinutes,
        monthlyWorkingDays,
        assumedSavingsPercent,
      }),
    [employees, dailyManualMinutes, monthlyWorkingDays, assumedSavingsPercent]
  );

  const savedBarPercent = Math.min(80, Math.max(5, assumedSavingsPercent));
  const remainingBarPercent = 100 - savedBarPercent;

  return (
    <div
      id="efficiency-calculator"
      className="scroll-mt-24 rounded-3xl border border-[#dce5f0] bg-white p-6 sm:p-8 lg:p-10 shadow-sm"
    >
      <div className="max-w-2xl mb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f0fdfa] border border-[#99f6e4] px-3 py-1 text-xs font-semibold text-[#0f766e]">
          <Calculator className="h-3.5 w-3.5" />
          Business Efficiency Calculator
        </span>
        <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0a1d3a]">
          Estimate How Much Manual Time Your Team Spends Each Month
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Adjust the inputs below to model current repetitive workload (such as
          spreadsheet updates, manual approvals, or repeated support answers)
          and explore illustrative time-saving scenarios.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Employees */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="calc-employees"
                className="text-sm font-bold text-[#0a1d3a]"
              >
                Number of employees involved
              </label>
              <input
                id="calc-employees"
                type="number"
                min={1}
                max={200}
                value={employees}
                onChange={(e) => setEmployees(Number(e.target.value) || 1)}
                className="w-20 rounded-lg border border-[#c3d2e4] px-2.5 py-1 text-right font-mono text-sm font-bold text-[#0a1d3a] focus:border-[#1d5fff] focus:outline-none"
              />
            </div>
            <input
              type="range"
              aria-label="Number of employees slider"
              min={1}
              max={50}
              value={Math.min(50, employees)}
              onChange={(e) => setEmployees(Number(e.target.value))}
              className="w-full accent-[#1d5fff] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>1 person</span>
              <span>25 people</span>
              <span>50+ people</span>
            </div>
          </div>

          {/* Daily manual work minutes */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="calc-minutes"
                className="text-sm font-bold text-[#0a1d3a]"
              >
                Daily manual work per employee (minutes)
              </label>
              <input
                id="calc-minutes"
                type="number"
                min={5}
                max={480}
                value={dailyManualMinutes}
                onChange={(e) =>
                  setDailyManualMinutes(Number(e.target.value) || 5)
                }
                className="w-20 rounded-lg border border-[#c3d2e4] px-2.5 py-1 text-right font-mono text-sm font-bold text-[#0a1d3a] focus:border-[#1d5fff] focus:outline-none"
              />
            </div>
            <input
              type="range"
              aria-label="Daily manual minutes slider"
              min={10}
              max={240}
              step={5}
              value={Math.min(240, dailyManualMinutes)}
              onChange={(e) => setDailyManualMinutes(Number(e.target.value))}
              className="w-full accent-[#1d5fff] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>10 min/day</span>
              <span>120 min/day</span>
              <span>240 min/day</span>
            </div>
          </div>

          {/* Monthly working days */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="calc-days"
                className="text-sm font-bold text-[#0a1d3a]"
              >
                Monthly working days
              </label>
              <input
                id="calc-days"
                type="number"
                min={1}
                max={31}
                value={monthlyWorkingDays}
                onChange={(e) =>
                  setMonthlyWorkingDays(Number(e.target.value) || 1)
                }
                className="w-20 rounded-lg border border-[#c3d2e4] px-2.5 py-1 text-right font-mono text-sm font-bold text-[#0a1d3a] focus:border-[#1d5fff] focus:outline-none"
              />
            </div>
            <input
              type="range"
              aria-label="Monthly working days slider"
              min={15}
              max={30}
              value={Math.min(30, Math.max(15, monthlyWorkingDays))}
              onChange={(e) => setMonthlyWorkingDays(Number(e.target.value))}
              className="w-full accent-[#1d5fff] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>15 days</span>
              <span>22 days</span>
              <span>30 days</span>
            </div>
          </div>

          {/* Assumed percentage of time savings */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="calc-savings"
                className="text-sm font-bold text-[#0a1d3a]"
              >
                Assumed time-savings scenario (%)
              </label>
              <span className="rounded-lg bg-[#f0fdfa] border border-[#99f6e4] px-3 py-1 font-mono text-sm font-bold text-[#0f766e]">
                {assumedSavingsPercent}%
              </span>
            </div>
            <input
              id="calc-savings"
              type="range"
              min={10}
              max={70}
              step={5}
              value={assumedSavingsPercent}
              onChange={(e) => setAssumedSavingsPercent(Number(e.target.value))}
              className="w-full accent-[#0d9488] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>Conservative (10%)</span>
              <span>Moderate (35%)</span>
              <span>High Automation (70%)</span>
            </div>
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0a1d3a] p-6 text-white space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2dd4bf]">
              Illustrative Projection
            </span>
            <Clock className="h-4 w-4 text-[#2dd4bf]" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
              <p className="text-[11px] text-slate-300">
                Current Monthly Manual Work
              </p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-white">
                {result.currentMonthlyHours}
                <span className="text-xs font-sans font-normal text-slate-300 ml-1">
                  hrs
                </span>
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                ~{result.currentAnnualHours} hrs / year
              </p>
            </div>

            <div className="rounded-xl bg-[#14b8a6]/15 border border-[#2dd4bf]/35 p-3.5">
              <p className="text-[11px] text-[#ccfbf1]">
                Potential Time Saved / Mo
              </p>
              <p className="mt-1 text-2xl font-extrabold font-mono text-[#2dd4bf]">
                {result.estimatedSavedMonthlyHours}
                <span className="text-xs font-sans font-normal text-[#ccfbf1] ml-1">
                  hrs
                </span>
              </p>
              <p className="mt-0.5 text-[11px] text-[#ccfbf1]/80">
                ~{result.equivalentWorkdaysSavedPerMonth} workdays / mo
              </p>
            </div>
          </div>

          {/* Visual Capacity Breakdown Bar */}
          <div>
            <div className="flex justify-between text-[11px] text-slate-300 mb-1.5">
              <span>Remaining: {result.remainingMonthlyHours} hrs</span>
              <span className="text-[#2dd4bf] font-semibold">
                Reclaimed: {result.estimatedSavedMonthlyHours} hrs (
                {assumedSavingsPercent}%)
              </span>
            </div>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="bg-[#3d7bff] transition-all duration-300"
                style={{ width: `${remainingBarPercent}%` }}
              />
              <div
                className="bg-[#2dd4bf] transition-all duration-300"
                style={{ width: `${savedBarPercent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-300">
              Potential annual capacity reclaimed:{" "}
              <strong className="text-white font-mono">
                {result.estimatedSavedAnnualHours} hours / year
              </strong>
            </p>
          </div>

          {/* Contextual Consultation CTA */}
          <Link
            href={`/consultation?source=efficiency-calculator`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1d5fff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1448d6] transition-colors focus-ring"
          >
            Discuss a Workflow Review
            <ArrowRight className="h-4 w-4" />
          </Link>

          {/* Mandatory Honest Disclaimer */}
          <div className="flex items-start gap-2 rounded-xl bg-white/[0.04] border border-white/10 p-3 text-[11px] leading-relaxed text-slate-300">
            <Info className="h-4 w-4 text-[#2dd4bf] shrink-0 mt-0.5" />
            <span>
              <strong>Estimate disclaimer:</strong> Calculations are illustrative
              projections based solely on the assumptions you enter. Actual time
              savings depend on workflow complexity, system scope, and team
              adoption, and are not guaranteed.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
