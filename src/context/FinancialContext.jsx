import { createContext, useContext, useMemo, useState } from 'react';
import { EXPENSE_CATEGORIES } from '../utils/hmrcRates';

const FinancialContext = createContext(null);

const initialSales = [
  {
    id: 's-1',
    date: '2026-02-10',
    clientName: 'Northshore Digital Ltd',
    description: 'Website retainer',
    netAmount: 2400,
    vatRate: 20,
    status: 'paid',
    recurring: true
  },
  {
    id: 's-2',
    date: '2026-02-16',
    clientName: 'Marlow Studio',
    description: 'Brand consultation',
    netAmount: 850,
    vatRate: 20,
    status: 'unpaid',
    recurring: false
  }
];

const initialExpenses = [
  {
    id: 'e-1',
    date: '2026-02-12',
    supplier: 'Trainline',
    description: 'Client travel to London',
    amount: 120,
    vatRate: 20,
    category: 'travel',
    allowableAmount: 120
  },
  {
    id: 'e-2',
    date: '2026-02-18',
    supplier: 'SaaS Co',
    description: 'Project management software',
    amount: 42,
    vatRate: 20,
    category: 'software',
    allowableAmount: 42
  },
  {
    id: 'e-3',
    date: '2026-02-20',
    supplier: 'Client dinner',
    description: 'Restaurant',
    amount: 95,
    vatRate: 20,
    category: 'client-entertainment',
    allowableAmount: 0
  }
];

const getAllowableAmount = (amount, categoryKey) => {
  const category = EXPENSE_CATEGORIES.find((item) => item.key === categoryKey);
  if (!category) return amount;
  if (category.claimability === 'non-claimable') return 0;
  if (category.claimability === 'partial') return amount * 0.5;
  return amount;
};

export const FinancialProvider = ({ children }) => {
  const [sales, setSales] = useState(initialSales);
  const [expenses, setExpenses] = useState(initialExpenses);

  const addSale = (sale) => {
    setSales((prev) => [...prev, { ...sale, id: `s-${Date.now()}` }]);
  };

  const addExpense = (expense) => {
    setExpenses((prev) => [
      ...prev,
      {
        ...expense,
        id: `e-${Date.now()}`,
        allowableAmount: getAllowableAmount(expense.amount, expense.category)
      }
    ]);
  };

  const value = useMemo(
    () => ({
      sales,
      expenses,
      addSale,
      addExpense
    }),
    [sales, expenses]
  );

  return <FinancialContext.Provider value={value}>{children}</FinancialContext.Provider>;
};

export const useFinancial = () => {
  const context = useContext(FinancialContext);
  if (!context) throw new Error('useFinancial must be used inside FinancialProvider');
  return context;
};
