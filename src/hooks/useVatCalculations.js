import { useMemo } from 'react';

const asVatRate = (rate) => {
  if (rate === 'exempt' || rate === 'outside') return 0;
  return Number(rate) / 100;
};

const sum = (items, cb) => items.reduce((acc, item) => acc + cb(item), 0);

export const useVatCalculations = (sales, expenses) => {
  return useMemo(() => {
    const vatCollected = sum(sales, (sale) => sale.netAmount * asVatRate(sale.vatRate));
    const vatPaid = sum(expenses, (expense) => expense.amount * asVatRate(expense.vatRate));
    const vatDue = vatCollected - vatPaid;

    const totalSalesNet = sum(sales, (sale) => sale.netAmount);
    const totalAllowableExpenses = sum(expenses, (expense) => expense.allowableAmount);

    return {
      vatCollected,
      vatPaid,
      vatDue,
      totalSalesNet,
      totalAllowableExpenses
    };
  }, [sales, expenses]);
};
