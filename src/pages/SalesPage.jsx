import { useMemo, useState } from 'react';
import { Card } from '../components/Card';
import { Field } from '../components/Field';
import { VAT_RATES } from '../utils/hmrcRates';

const initialForm = {
  date: '',
  clientName: '',
  description: '',
  netAmount: '',
  vatRate: 20,
  status: 'invoiced',
  recurring: false
};

const computeVat = (amount, rate) => {
  if (rate === 'exempt' || rate === 'outside') return 0;
  return Number(amount || 0) * (Number(rate) / 100);
};

export const SalesPage = ({ sales, onCreate }) => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);

  const vatAmount = useMemo(() => computeVat(form.netAmount, form.vatRate), [form.netAmount, form.vatRate]);
  const runningTotal = useMemo(
    () => sales.reduce((acc, item) => acc + item.netAmount + computeVat(item.netAmount, item.vatRate), 0),
    [sales]
  );

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const submit = () => {
    onCreate({
      ...form,
      netAmount: Number(form.netAmount),
      vatRate: form.vatRate
    });
    setForm(initialForm);
    setStep(0);
  };

  const stepValid =
    step === 0
      ? form.date && form.clientName && form.description
      : form.netAmount && form.vatRate !== '' && form.status;

  return (
    <main className="mx-auto max-w-md space-y-3 px-4 py-4 pb-24">
      <h1 className="text-2xl font-bold">Sales Entry</h1>
      <p className="text-sm text-slate-600">Log invoices out. Keep it fast and clear.</p>

      <Card title="Running total panel" subtitle="Always visible while you enter invoices">
        <div className="rounded-xl bg-teal-50 p-3 text-teal-900">
          <p className="text-xs">Total invoiced incl. VAT</p>
          <p className="text-2xl font-bold">£{runningTotal.toFixed(2)}</p>
        </div>
      </Card>

      <Card title={`Step ${step + 1} of 2`} subtitle="Max 3 fields per screen on mobile.">
        {step === 0 ? (
          <div className="space-y-4">
            <Field label="Invoice date" hint="Example: 2026-02-23">
              <input
                type="date"
                className="w-full rounded-xl border border-slate-300 px-3"
                value={form.date}
                onChange={(e) => update('date', e.target.value)}
              />
            </Field>

            <Field label="Client name" hint="Example: Acme Design Ltd">
              <input
                className="w-full rounded-xl border border-slate-300 px-3"
                placeholder="Acme Design Ltd"
                value={form.clientName}
                onChange={(e) => update('clientName', e.target.value)}
              />
            </Field>

            <Field label="Description" hint="Example: February retainer">
              <input
                className="w-full rounded-xl border border-slate-300 px-3"
                placeholder="February retainer"
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
              />
            </Field>
          </div>
        ) : (
          <div className="space-y-4">
            <Field label="Net amount" hint="Example: 1250.00">
              <input
                type="number"
                className="w-full rounded-xl border border-slate-300 px-3"
                placeholder="1250.00"
                value={form.netAmount}
                onChange={(e) => update('netAmount', e.target.value)}
              />
            </Field>

            <Field label="VAT rate" hint="Choose the rate shown on your invoice">
              <select
                className="w-full rounded-xl border border-slate-300 px-3"
                value={form.vatRate}
                onChange={(e) => update('vatRate', e.target.value === 'exempt' || e.target.value === 'outside' ? e.target.value : Number(e.target.value))}
              >
                {VAT_RATES.map((rate) => (
                  <option key={rate.label} value={rate.value}>
                    {rate.label}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Status" hint="Is this invoice paid yet?">
              <select
                className="w-full rounded-xl border border-slate-300 px-3"
                value={form.status}
                onChange={(e) => update('status', e.target.value)}
              >
                <option value="invoiced">Invoiced</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
              </select>
            </Field>

            <label className="flex items-center gap-2 rounded-xl bg-slate-100 p-3 text-sm">
              <input
                type="checkbox"
                checked={form.recurring}
                onChange={(e) => update('recurring', e.target.checked)}
              />
              Recurring invoice (create this monthly)
            </label>

            <p className="rounded-xl bg-teal-50 p-3 text-sm text-teal-900">VAT auto-calculated: £{vatAmount.toFixed(2)}</p>
          </div>
        )}

        <div className="mt-4 flex gap-2">
          {step > 0 ? (
            <button className="w-1/2 rounded-xl border border-slate-300 bg-white font-semibold" onClick={() => setStep(0)}>
              Back
            </button>
          ) : null}
          {step === 0 ? (
            <button
              className="w-full rounded-xl bg-teal-700 font-semibold text-white disabled:bg-slate-300"
              disabled={!stepValid}
              onClick={() => setStep(1)}
            >
              Continue
            </button>
          ) : (
            <button
              className="w-full rounded-xl bg-teal-700 font-semibold text-white disabled:bg-slate-300"
              disabled={!stepValid}
              onClick={submit}
            >
              Save invoice
            </button>
          )}
        </div>
      </Card>
    </main>
  );
};
