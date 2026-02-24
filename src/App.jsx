import { useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { FeedbackWidget } from './components/FeedbackWidget';
import { FinancialProvider, useFinancial } from './context/FinancialContext';
import { UserProvider, useUser } from './context/UserContext';
import { useTaxEstimations } from './hooks/useTaxEstimations';
import { useVatCalculations } from './hooks/useVatCalculations';
import { DashboardPage } from './pages/DashboardPage';
import { ExpensesPage } from './pages/ExpensesPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { ReportsPage } from './pages/ReportsPage';
import { SalesPage } from './pages/SalesPage';

const AppShell = () => {
  const { onboarding, saveOnboarding } = useUser();
  const { sales, expenses, addSale, addExpense } = useFinancial();
  const [activeTab, setActiveTab] = useState('dashboard');

  const vatSummary = useVatCalculations(sales, expenses);
  const taxSummary = useTaxEstimations(vatSummary.totalSalesNet, vatSummary.totalAllowableExpenses);

  const currentPage = useMemo(() => {
    if (activeTab === 'sales') return <SalesPage sales={sales} onCreate={addSale} />;
    if (activeTab === 'expenses') return <ExpensesPage onCreate={addExpense} />;
    if (activeTab === 'reports') return <ReportsPage businessType={onboarding.businessType} />;
    return <DashboardPage vatSummary={vatSummary} taxSummary={taxSummary} />;
  }, [activeTab, addExpense, addSale, onboarding.businessType, sales, taxSummary, vatSummary]);

  if (!onboarding.completed) {
    return <OnboardingPage initialValues={onboarding} onComplete={saveOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {currentPage}
      <FeedbackWidget />
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

const App = () => {
  return (
    <UserProvider>
      <FinancialProvider>
        <AppShell />
      </FinancialProvider>
    </UserProvider>
  );
};

export default App;
