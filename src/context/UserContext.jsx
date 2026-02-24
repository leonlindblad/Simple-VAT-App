import { createContext, useContext, useMemo, useState } from 'react';

const UserContext = createContext(null);

const initialOnboarding = {
  vatScheme: '',
  vatNumber: '',
  vatPeriod: 'quarterly',
  businessType: 'sole-trader',
  flatRatePercent: '',
  completed: false
};

export const UserProvider = ({ children }) => {
  const [onboarding, setOnboarding] = useState(() => {
    const saved = localStorage.getItem('simple-vat-onboarding');
    return saved ? JSON.parse(saved) : initialOnboarding;
  });

  const saveOnboarding = (next) => {
    setOnboarding(next);
    localStorage.setItem('simple-vat-onboarding', JSON.stringify(next));
  };

  const value = useMemo(
    () => ({
      onboarding,
      saveOnboarding
    }),
    [onboarding]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used inside UserProvider');
  return context;
};
