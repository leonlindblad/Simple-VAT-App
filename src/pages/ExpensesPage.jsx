import { useMemo, useState } from 'react';
import { Card } from '../components/Card';
import { Field } from '../components/Field';
import { EXPENSE_CATEGORIES, VAT_RATES } from '../utils/hmrcRates';

const initialForm = {
  date: '',
  supplier: '',
  description: '',
  amount: '',
  vatRate: 20,
  category: 'travel'
};

const tipByCategory = {
  travel: 'Did you know? Keep ticket receipts to support VAT claims.',
  'car-fuel': 'Tip: a mileage log helps separate personal and business use clearly.',
  'home-office': 'Tip: compare HMRC flat rate vs actual costs each quarter.',
  'client-entertainment': 'Tip: mark this as non-claimable now to avoid overestimating relief.',
  equipment: 'Tip: larger equipment may qualify for capital allowances.',
  software: 'Tip: annual software plans can often be fully allowable.',
  clothing: 'Tip: only uniforms or protective clothing are typically allowable.',
  'mobile-phone': 'Tip: split bills by business-use percentage each month.'
};

export const ExpensesPage = ({ onCreate }) => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);

  const category = useMemo(
    () => EXPENSE_CATEGORIES.find((item) => item.key === form.category) ?? EXPENSE_CATEGORIES[0],
    [form.category]
  );

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const submit = () => {
    onCreate({
      ...form,
      amount: Number(form.amount),
      vatRate: form.vatRate
    });
    setForm(initialForm);
    setStep(0);
  };

  const stepValid =
    step === 0
      ? form.date && form.supplier && form.description
      : form.amount && form.vatRate !== '' && form.category;

  const claimTone =
    category.claimability === 'claimable'
      ? 'bg-teal-50 text-teal-900'
      : category.claimability === 'non-claimable'
        ? 'bg-red-50 text-red-900'
        : 'bg-amber-50 text-amber-900';

  return (
    <main className="mx-auto max-w-md space-y-3 px-4 py-4 pb-24">
      <h1 className="text-2xl font-bold">Expenses Entry</h1>
      <p className="text-sm text-slate-600">Log purchases in with clear claimability guidance.</p>

      <Card title={`Step ${step + 1} of 2`} subtitle="Simple flow for a 375px phone.">
        {step === 0 ? (
          <div className="space-y-4">
            <Field label="Expense date" hint="Example: 2026-02-23">
              <input
                type="date"
                className="w-full rounded-xl border border-slate-300 px-3"
                value={form.date}
                onChange={(e) => update('date', e.target.value)}
              />
            </Field>

            <Field label="Supplier" hint="Example: British Airways">
              <input
                className="w-full rounded-xl border border-slate-300 px-3"
                placeholder="British Airways"
                value={form.supplier}
                onChange={(e) => update('supplier', e.target.value)}
              />
            </Field>

            <Field label="Description" hint="Example: Client meeting travel">
              <input
                className="w-full rounded-xl border border-slate-300 px-3"
                placeholder="Client meeting travel"
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
              />
            </Field>
          </div>
        ) : (
          <div className="space-y-4">
            <Field label="Amount" hint="Example: 89.99">
              <input
                type="number"
                className="w-full rounded-xl border border-slate-300 px-3"
                placeholder="89.99"
                value={form.amount}
                onChange={(e) => update('amount', e.target.value)}
              />
            </Field>

            <Field label="VAT rate" hint="Choose the VAT shown on the receipt/invoice">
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

            <Field label="Category" hint="Pick the closest option">
              <select
                className="w-full rounded-xl border border-slate-300 px-3"
                value={form.category}
                onChange={(e) => update('category', e.target.value)}
              >
                {EXPENSE_CATEGORIES.map((entry) => (
                  <option key={entry.key} value={entry.key}>
                    {entry.label}
                  </option>
                ))}
              </select>
            </Field>

            <p className={`rounded-xl p-3 text-sm ${claimTone}`}>
              {category.claimability === 'claimable' ? 'Claimable' : category.claimability === 'partial' ? 'Partially claimable' : 'Not claimable'}:{' '}
              {category.why}
            </p>

            <p className="rounded-xl bg-slate-100 p-3 text-sm text-slate-700">{tipByCategory[form.category]}</p>

            <a className="text-sm font-semibold text-teal-700 underline" href={category.hmrcRef}>
              HMRC rule reference for this category
            </a>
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
              Save expense
            </button>
          )}
        </div>
      </Card>
    </main>
  );
};
