const formatGBP = (value) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 2
  }).format(value);

export const MoneyStat = ({ label, value, tone = 'neutral' }) => {
  const toneClass =
    tone === 'good'
      ? 'text-good'
      : tone === 'bad'
        ? 'text-bad'
        : tone === 'warn'
          ? 'text-warn'
          : 'text-slate-900';

  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-xs text-slate-600">{label}</p>
      <p className={`mt-1 text-xl font-bold ${toneClass}`}>{formatGBP(value)}</p>
    </div>
  );
};
