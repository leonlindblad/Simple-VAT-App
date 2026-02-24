import { useMemo } from 'react';
import {
  CLASS_2_SMALL_PROFITS_THRESHOLD,
  CLASS_2_WEEKLY,
  CLASS_4_NI,
  INCOME_TAX_BANDS,
  PERSONAL_ALLOWANCE
} from '../utils/taxBands';

const calculateBandTax = (taxable, bands) => {
  let remaining = taxable;
  let previousCap = 0;
  let result = 0;

  for (const band of bands) {
    if (remaining <= 0) break;
    const segmentSize = Math.min(band.upTo - previousCap, remaining);
    result += segmentSize * band.rate;
    remaining -= segmentSize;
    previousCap = band.upTo;
  }

  return result;
};

export const useTaxEstimations = (totalSalesNet, totalAllowableExpenses) => {
  return useMemo(() => {
    const estimatedProfit = Math.max(totalSalesNet - totalAllowableExpenses, 0);
    const taxableAfterAllowance = Math.max(estimatedProfit - PERSONAL_ALLOWANCE, 0);

    const incomeTax = calculateBandTax(taxableAfterAllowance, INCOME_TAX_BANDS);
    const class4Ni = calculateBandTax(estimatedProfit, CLASS_4_NI);
    const class2Ni = estimatedProfit > CLASS_2_SMALL_PROFITS_THRESHOLD ? CLASS_2_WEEKLY * 52 : 0;

    return {
      estimatedProfit,
      taxableAfterAllowance,
      incomeTax,
      class4Ni,
      class2Ni,
      totalEstimatedBill: incomeTax + class4Ni + class2Ni,
      allowanceUsed: Math.min(estimatedProfit, PERSONAL_ALLOWANCE),
      allowanceLeft: Math.max(PERSONAL_ALLOWANCE - estimatedProfit, 0),
      distanceToHigherBand: Math.max(50270 - taxableAfterAllowance, 0)
    };
  }, [totalSalesNet, totalAllowableExpenses]);
};
