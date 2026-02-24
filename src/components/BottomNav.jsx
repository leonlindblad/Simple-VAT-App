const tabs = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'sales', label: 'Sales' },
  { id: 'expenses', label: 'Expenses' },
  { id: 'reports', label: 'Reports' }
];

export const BottomNav = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-slate-200 bg-white">
      <ul className="mx-auto grid max-w-md grid-cols-4 px-2 py-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <li key={tab.id}>
              <button
                className={`w-full rounded-xl px-2 py-2 text-xs font-semibold min-h-12 ${
                  isActive ? 'bg-teal-100 text-teal-900' : 'text-slate-600'
                }`}
                onClick={() => onTabChange(tab.id)}
              >
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
