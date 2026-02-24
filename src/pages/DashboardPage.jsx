import { Card } from '../components/Card';
import { MoneyStat } from '../components/MoneyStat';
import { HMRC_LINKS } from '../utils/hmrcRates';
import { PERSONAL_ALLOWANCE } from '../utils/taxBands';
import { DISCLAIMER } from '../utils/vatRules';

const daysUntil = (targetDate) => {
  const now = new Date();
  const target = new Date(targetDate);
  const ms = target.setHours(0, 0, 0, 0) - now.setHours(0, 0, 0, 0);
  return Math.max(Math.ceil(ms / (1000 * 60 * 60 * 24)), 0);
};

export const DashboardPage = ({ vatSummary, taxSummary }) => {
  const vatDueDate = '2026-04-07';
  const dueInDays = daysUntil(vatDueDate);

  return (
    <main className="mx-auto max-w-md space-y-3 px-4 py-4 pb-24">
      <h1 className="text-2xl font-bold text-slate-900">Tax Dashboard</h1>
      <p className="text-sm text-slate-600">Live estimates that update whenever you add sales or expenses.</p>

      <Card title="VAT Section" subtitle="What to reserve for your VAT return">
        <div className="space-y-2">
          <MoneyStat label="VAT collected on sales" value={vatSummary.vatCollected} tone="good" />
          <MoneyStat label="VAT paid on purchases (input tax)" value={vatSummary.vatPaid} tone="neutral" />
          <MoneyStat
            label={vatSummary.vatDue >= 0 ? 'VAT you owe HMRC' : 'VAT refund due'}
            value={Math.abs(vatSummary.vatDue)}
            tone={vatSummary.vatDue >= 0 ? 'bad' : 'good'}
          />
          <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
            Next VAT return due on 7 April 2026 ({dueInDays} days left). Put this aside in a separate bank
            account now.
          </p>
        </div>
      </Card>

      <Card title="Income Tax & NI (estimate)" subtitle="Guidance based on current config rates.">
        <div className="space-y-2">
          <MoneyStat label="Total sales (net)" value={vatSummary.totalSalesNet} tone="good" />
          <MoneyStat label="Total allowable expenses" value={vatSummary.totalAllowableExpenses} tone="neutral" />
          <MoneyStat label="Estimated taxable profit" value={taxSummary.estimatedProfit} tone="warn" />
          <MoneyStat label="Estimated Income Tax due" value={taxSummary.incomeTax} tone="bad" />
          <MoneyStat label="Estimated Class 4 NI due" value={taxSummary.class4Ni} tone="bad" />
          <MoneyStat label="Estimated Class 2 NI due" value={taxSummary.class2Ni} tone="bad" />
          <MoneyStat label="Total estimated tax bill" value={taxSummary.totalEstimatedBill} tone="bad" />
          <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">
            You should have £{taxSummary.totalEstimatedBill.toFixed(2)} in reserve to cover all taxes.
          </p>
        </div>
      </Card>

      <Card title="Personal allowance tracker" subtitle="Track your £12,570 allowance in real time.">
        <div className="space-y-2 text-sm">
          <p>
            Used: <strong>£{taxSummary.allowanceUsed.toFixed(2)}</strong> of £{PERSONAL_ALLOWANCE}
          </p>
          <p>
            Remaining: <strong>£{taxSummary.allowanceLeft.toFixed(2)}</strong>
          </p>
          <p className="rounded-xl bg-slate-100 p-3">
            You are £{taxSummary.distanceToHigherBand.toFixed(2)} away from the 40% tax band.
          </p>
        </div>
      </Card>

      <Card title="HMRC links" subtitle="Quick references">
        <ul className="space-y-1 text-sm">
          <li>
            <a className="text-teal-700 underline" href={HMRC_LINKS.vatNotice700}>
              VAT Notice 700
            </a>
          </li>
          <li>
            <a className="text-teal-700 underline" href={HMRC_LINKS.vatReturns}>
              VAT returns guidance
            </a>
          </li>
          <li>
            <a className="text-teal-700 underline" href={HMRC_LINKS.incomeTaxRates}>
              Income Tax rates
            </a>
          </li>
          <li>
            <a className="text-teal-700 underline" href={HMRC_LINKS.nationalInsurance}>
              National Insurance rates
            </a>
          </li>
        </ul>
      </Card>

      <p className="rounded-xl bg-slate-100 p-3 text-xs text-slate-700">{DISCLAIMER}</p>
    </main>
  );
};
