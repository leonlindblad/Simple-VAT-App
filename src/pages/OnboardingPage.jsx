import { useState } from 'react';
import { Card } from '../components/Card';
import { Field } from '../components/Field';
import { FLAT_RATE_TABLE, HMRC_LINKS } from '../utils/hmrcRates';
import { VAT_PERIODS, VAT_SCHEMES } from '../utils/vatRules';

const steps = ['VAT setup', 'Business details', 'Flat Rate details', 'Review'];

export const OnboardingPage = ({ initialValues, onComplete }) => {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialValues);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const canContinue = () => {
    if (step === 0) return Boolean(form.vatScheme && form.vatNumber && form.vatPeriod);
    if (step === 1) return Boolean(form.businessType);
    if (step === 2 && form.vatScheme === 'flat-rate') return Boolean(form.flatRatePercent);
    return true;
  };

  const next = () => {
    if (step === 2 || (step === 1 && form.vatScheme !== 'flat-rate')) {
      onComplete({ ...form, completed: true });
      return;
    }
    setStep((s) => s + 1);
  };

  return (
    <main className="mx-auto min-h-screen max-w-md px-4 py-4 pb-24">
      <h1 className="text-2xl font-bold text-slate-900">Welcome to Simple VAT</h1>
      <p className="mt-1 text-sm text-slate-600">
        Step {step + 1} of {form.vatScheme === 'flat-rate' ? 4 : 3}: {steps[step]}
      </p>

      {step === 0 ? (
        <Card title="Set up your VAT profile" subtitle="No jargon. We explain each option in plain English.">
          <div className="space-y-4">
            <Field label="VAT scheme" hint="Example: Standard VAT accounting">
              <select
                className="w-full rounded-xl border border-slate-300 px-3"
                value={form.vatScheme}
                onChange={(e) => update('vatScheme', e.target.value)}
              >
                <option value="">Choose your VAT scheme</option>
                {VAT_SCHEMES.map((scheme) => (
                  <option key={scheme.id} value={scheme.id}>
                    {scheme.label}
                  </option>
                ))}
              </select>
            </Field>

            {form.vatScheme ? (
              <p className="rounded-xl bg-teal-50 p-3 text-sm text-teal-900">
                {VAT_SCHEMES.find((s) => s.id === form.vatScheme)?.summary}
              </p>
            ) : null}

            <Field label="VAT registration number" hint="Example: GB123456789">
              <input
                className="w-full rounded-xl border border-slate-300 px-3"
                placeholder="GB123456789"
                value={form.vatNumber}
                onChange={(e) => update('vatNumber', e.target.value)}
              />
            </Field>

            <Field label="VAT return period" hint="How often you file VAT returns">
              <select
                className="w-full rounded-xl border border-slate-300 px-3"
                value={form.vatPeriod}
                onChange={(e) => update('vatPeriod', e.target.value)}
              >
                {VAT_PERIODS.map((period) => (
                  <option key={period.value} value={period.value}>
                    {period.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </Card>
      ) : null}

      {step === 1 ? (
        <Card title="Business details" subtitle="Choose the business structure that matches your setup.">
          <div className="space-y-4">
            <Field label="Business type" hint="Example: Sole trader or limited company">
              <select
                className="w-full rounded-xl border border-slate-300 px-3"
                value={form.businessType}
                onChange={(e) => update('businessType', e.target.value)}
              >
                <option value="sole-trader">Sole trader</option>
                <option value="limited-company">Limited company</option>
              </select>
            </Field>
            <p className="rounded-xl bg-teal-50 p-3 text-sm text-teal-900">
              Limited company and employee reporting is available in the Reports tab.
            </p>
          </div>
        </Card>
      ) : null}

      {step === 2 && form.vatScheme === 'flat-rate' ? (
        <Card title="Flat Rate Scheme" subtitle="Pick the closest business activity and rate.">
          <div className="space-y-4">
            <Field label="Your Flat Rate percentage" hint="Example: 14.5">
              <input
                type="number"
                step="0.1"
                className="w-full rounded-xl border border-slate-300 px-3"
                placeholder="14.5"
                value={form.flatRatePercent}
                onChange={(e) => update('flatRatePercent', e.target.value)}
              />
            </Field>

            <div className="rounded-xl border border-slate-200">
              <div className="border-b border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-700">
                HMRC Flat Rate examples
              </div>
              <ul className="divide-y divide-slate-100">
                {FLAT_RATE_TABLE.map((row) => (
                  <li key={row.trade} className="flex items-center justify-between p-3 text-sm">
                    <span>{row.trade}</span>
                    <span className="font-semibold">{row.rate}%</span>
                  </li>
                ))}
              </ul>
            </div>
            <a className="text-sm font-semibold text-teal-700 underline" href={HMRC_LINKS.flatRateScheme}>
              View full HMRC Flat Rate table
            </a>
          </div>
        </Card>
      ) : null}

      <div className="mt-4 flex gap-2">
        {step > 0 ? (
          <button
            className="w-1/2 rounded-xl border border-slate-300 bg-white px-4 font-semibold text-slate-700"
            onClick={() => setStep((s) => s - 1)}
          >
            Back
          </button>
        ) : null}
        <button
          className="w-full rounded-xl bg-teal-700 px-4 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          disabled={!canContinue()}
          onClick={next}
        >
          {step === 2 || (step === 1 && form.vatScheme !== 'flat-rate') ? 'Finish setup' : 'Continue'}
        </button>
      </div>
    </main>
  );
};
