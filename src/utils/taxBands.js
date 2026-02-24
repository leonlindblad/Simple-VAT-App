export const TAX_YEAR = '2025/26';

export const PERSONAL_ALLOWANCE = 12570;

export const INCOME_TAX_BANDS = [
  { upTo: 50270, rate: 0.2, label: 'Basic rate' },
  { upTo: 125140, rate: 0.4, label: 'Higher rate' },
  { upTo: Number.POSITIVE_INFINITY, rate: 0.45, label: 'Additional rate' }
];

export const CLASS_4_NI = [
  { upTo: 12570, rate: 0 },
  { upTo: 50270, rate: 0.06 },
  { upTo: Number.POSITIVE_INFINITY, rate: 0.02 }
];

export const CLASS_2_WEEKLY = 3.45;
export const CLASS_2_SMALL_PROFITS_THRESHOLD = 6725;

export const CORPORATION_TAX = {
  smallProfitsLimit: 50000,
  mainRateStart: 250000,
  smallProfitsRate: 0.19,
  mainRate: 0.25
};

export const DIVIDEND = {
  allowance: 500,
  basicRate: 0.0875,
  higherRate: 0.3375,
  additionalRate: 0.3935
};

export const PAYROLL = {
  employeeNiPrimaryThreshold: 12570,
  employeeNiUpperEarningsLimit: 50270,
  employeeNiMainRate: 0.08,
  employeeNiUpperRate: 0.02,
  employerNiSecondaryThreshold: 5000,
  employerNiRate: 0.15,
  pensionAutoEnrollEmployerRate: 0.03
};
