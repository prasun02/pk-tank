export interface EfficiencyInputs {
  employees: number;
  dailyManualMinutes: number;
  monthlyWorkingDays: number;
  assumedSavingsPercent: number;
}

export interface EfficiencyResults {
  currentMonthlyMinutes: number;
  currentMonthlyHours: number;
  currentAnnualHours: number;
  estimatedSavedMonthlyHours: number;
  estimatedSavedAnnualHours: number;
  remainingMonthlyHours: number;
  equivalentWorkdaysSavedPerMonth: number;
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function calculateEfficiencyEstimate(
  raw: EfficiencyInputs
): EfficiencyResults {
  const employees = clamp(Math.round(raw.employees), 1, 500);
  const dailyManualMinutes = clamp(raw.dailyManualMinutes, 5, 480);
  const monthlyWorkingDays = clamp(Math.round(raw.monthlyWorkingDays), 1, 31);
  const assumedSavingsPercent = clamp(raw.assumedSavingsPercent, 5, 80);

  const currentMonthlyMinutes =
    employees * dailyManualMinutes * monthlyWorkingDays;
  const currentMonthlyHours = Number((currentMonthlyMinutes / 60).toFixed(1));
  const currentAnnualHours = Number((currentMonthlyHours * 12).toFixed(1));

  const savedRatio = assumedSavingsPercent / 100;
  const estimatedSavedMonthlyHours = Number(
    (currentMonthlyHours * savedRatio).toFixed(1)
  );
  const estimatedSavedAnnualHours = Number(
    (estimatedSavedMonthlyHours * 12).toFixed(1)
  );
  const remainingMonthlyHours = Number(
    Math.max(0, currentMonthlyHours - estimatedSavedMonthlyHours).toFixed(1)
  );
  // Assuming an 8-hour standard workday for illustrative scale
  const equivalentWorkdaysSavedPerMonth = Number(
    (estimatedSavedMonthlyHours / 8).toFixed(1)
  );

  return {
    currentMonthlyMinutes,
    currentMonthlyHours,
    currentAnnualHours,
    estimatedSavedMonthlyHours,
    estimatedSavedAnnualHours,
    remainingMonthlyHours,
    equivalentWorkdaysSavedPerMonth,
  };
}
