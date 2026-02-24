import { useMemo } from 'react';
import { CORPORATION_TAX, DIVIDEND, INCOME_TAX_BANDS, PERSONAL_ALLOWANCE } from '../utils/taxBands';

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

const corporationTaxForProfit = (profit) => {
  if (profit <= 0) return 0;
  if (profit <= CORPORATION_TAX.smallProfitsLimit) {
    return profit * CORPORATION_TAX.smallProfitsRate;
  }
  if (profit >= CORPORATION_TAX.mainRateStart) {
    return profit * CORPORATION_TAX.mainRate;
  }

  const span = CORPORATION_TAX.mainRateStart - CORPORATION_TAX.smallProfitsLimit;
  const progress = (profit - CORPORATION_TAX.smallProfitsLimit) / span;
  const blendedRate =
    CORPORATION_TAX.smallProfitsRate +
    (CORPORATION_TAX.mainRate - CORPORATION_TAX.smallProfitsRate) * progress;

  return profit * blendedRate;
};

const dividendTaxForOwner = (salary, dividends) => {
  const salaryTaxable = Math.max(salary - PERSONAL_ALLOWANCE, 0);
  const salaryTax = computeProgressiveTax(salaryTaxable, INCOME_TAX_BANDS);

  let remainingDividends = Math.max(dividends - DIVIDEND.allowance, 0);
  let dividendTax = 0;

  const basicBandRemaining = Math.max(50270 - salaryTaxable, 0);
  const atBasic = Math.min(remainingDividends, basicBandRemaining);
  dividendTax += atBasic * DIVIDEND.basicRate;
  remainingDividends -= atBasic;

  const higherBandRemaining = Math.max(125140 - Math.max(salaryTaxable, 50270), 0);
  const atHigher = Math.min(remainingDividends, higherBandRemaining);
  dividendTax += atHigher * DIVIDEND.higherRate;
  remainingDividends -= atHigher;

  if (remainingDividends > 0) {
    dividendTax += remainingDividends * DIVIDEND.additionalRate;
  }

  return {
    salaryTax,
    dividendTax,
    totalPersonalTax: salaryTax + dividendTax
  };
};

export const useLtdCompanyReport = ({ annualRevenue, allowableBusinessCosts, directorSalary, dividendsTaken }) => {
  return useMemo(() => {
    const revenue = Number(annualRevenue) || 0;
    const costs = Number(allowableBusinessCosts) || 0;
    const salary = Number(directorSalary) || 0;
    const dividends = Number(dividendsTaken) || 0;

    const operatingProfitBeforeSalary = Math.max(revenue - costs, 0);
    const companyProfitBeforeTax = Math.max(operatingProfitBeforeSalary - salary, 0);
    const corporationTax = corporationTaxForProfit(companyProfitBeforeTax);
    const companyProfitAfterTax = Math.max(companyProfitBeforeTax - corporationTax, 0);
    const distributableReserve = companyProfitAfterTax;

    const { salaryTax, dividendTax, totalPersonalTax } = dividendTaxForOwner(salary, dividends);

    return {
      revenue,
      costs,
      salary,
      dividends,
      operatingProfitBeforeSalary,
      companyProfitBeforeTax,
      corporationTax,
      companyProfitAfterTax,
      distributableReserve,
      salaryTax,
      dividendTax,
      totalPersonalTax,
      totalTaxBurden: corporationTax + totalPersonalTax
    };
  }, [annualRevenue, allowableBusinessCosts, directorSalary, dividendsTaken]);
};
