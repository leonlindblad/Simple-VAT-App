import { useMemo } from 'react';
import { INCOME_TAX_BANDS, PAYROLL, PERSONAL_ALLOWANCE } from '../utils/taxBands';

const WEEKS_PER_YEAR = 52;

const computeProgressiveTax = (amount, bands) => {
  let remaining = Math.max(amount, 0);
  let previousCap = 0;
  let tax = 0;

  for (const band of bands) {
    if (remaining <= 0) break;
    const taxableBand = Math.min(remaining, band.upTo - previousCap);
    tax += taxableBand * band.rate;
    remaining -= taxableBand;
    previousCap = band.upTo;
  }

  return tax;
};

const employeeNi = (annualGross) => {
  const mainBand = Math.max(
    Math.min(annualGross, PAYROLL.employeeNiUpperEarningsLimit) - PAYROLL.employeeNiPrimaryThreshold,
    0
  );
  const upperBand = Math.max(annualGross - PAYROLL.employeeNiUpperEarningsLimit, 0);
  return mainBand * PAYROLL.employeeNiMainRate + upperBand * PAYROLL.employeeNiUpperRate;
};

const employerNi = (annualGross) => {
  const taxable = Math.max(annualGross - PAYROLL.employerNiSecondaryThreshold, 0);
  return taxable * PAYROLL.employerNiRate;
};

export const useEmployeeCostReport = ({
  payType,
  annualSalary,
  hourlyRate,
  hoursPerWeek,
  daysPerWeek,
  breaksPaid,
  breakMinutesPerDay,
  pensionEnabled
}) => {
  return useMemo(() => {
    const safeHoursPerWeek = Number(hoursPerWeek) || 0;
    const safeDaysPerWeek = Number(daysPerWeek) || 0;
    const safeBreakMinutesPerDay = Number(breakMinutesPerDay) || 0;

    const annualGross =
      payType === 'salary'
        ? Number(annualSalary) || 0
        : (Number(hourlyRate) || 0) * safeHoursPerWeek * WEEKS_PER_YEAR;

    const incomeTax = computeProgressiveTax(Math.max(annualGross - PERSONAL_ALLOWANCE, 0), INCOME_TAX_BANDS);
    const employeeNationalInsurance = employeeNi(annualGross);
    const employerNationalInsurance = employerNi(annualGross);

    const pensionEmployer = pensionEnabled ? annualGross * PAYROLL.pensionAutoEnrollEmployerRate : 0;

    const yearlyEmployerCost = annualGross + employerNationalInsurance + pensionEmployer;
    const yearlyNetPay = annualGross - incomeTax - employeeNationalInsurance;

    const dailyGross = safeDaysPerWeek > 0 ? (annualGross / WEEKS_PER_YEAR) / safeDaysPerWeek : 0;
    const weeklyGross = annualGross / WEEKS_PER_YEAR;
    const weeklyNet = yearlyNetPay / WEEKS_PER_YEAR;

    const productiveHoursPerWeek = breaksPaid
      ? safeHoursPerWeek
      : Math.max(safeHoursPerWeek - (safeBreakMinutesPerDay / 60) * safeDaysPerWeek, 0);

    const trueHourlyCost =
      productiveHoursPerWeek > 0
        ? yearlyEmployerCost / (productiveHoursPerWeek * WEEKS_PER_YEAR)
        : 0;

    return {
      annualGross,
      incomeTax,
      employeeNationalInsurance,
      employerNationalInsurance,
      pensionEmployer,
      yearlyEmployerCost,
      yearlyNetPay,
      dailyGross,
      weeklyGross,
      weeklyNet,
      monthlyGross: annualGross / 12,
      monthlyNet: yearlyNetPay / 12,
      productiveHoursPerWeek,
      trueHourlyCost
    };
  }, [
    payType,
    annualSalary,
    hourlyRate,
    hoursPerWeek,
    daysPerWeek,
    breaksPaid,
    breakMinutesPerDay,
    pensionEnabled
  ]);
};
