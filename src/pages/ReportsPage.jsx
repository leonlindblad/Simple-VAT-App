import { useMemo, useState } from 'react';
import { Card } from '../components/Card';
import { Field } from '../components/Field';
import { useEmployeeCostReport } from '../hooks/useEmployeeCostReport';
import { useLtdCompanyReport } from '../hooks/useLtdCompanyReport';
import { HMRC_LINKS } from '../utils/hmrcRates';
import { DISCLAIMER } from '../utils/vatRules';

const formatGBP = (value) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 2
  }).format(value);

const SectionTab = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`w-1/2 rounded-xl px-3 py-2 text-sm font-semibold ${
      active ? 'bg-teal-700 text-white' : 'bg-white text-slate-700'
    }`}
  >
    {children}
  </button>
);

const SummaryRow = ({ label, value, tone = 'text-slate-900' }) => (
  <div className="flex items-start justify-between gap-3 py-2 text-sm">
    <p className="text-slate-600">{label}</p>
    <p className={`font-semibold ${tone}`}>{value}</p>
  </div>
);

const LtdReportPanel = () => {
  const [step, setStep] = useState(0);
  const [inputs, setInputs] = useState({
    annualRevenue: 78000,
    allowableBusinessCosts: 12000,
    directorSalary: 12570,
    dividendsTaken: 24000
  });

  const report = useLtdCompanyReport(inputs);
  const update = (key, value) => setInputs((prev) => ({ ...prev, [key]: value }));

  const stepValid =
    step === 0
      ? Number(inputs.annualRevenue) >= 0 && Number(inputs.allowableBusinessCosts) >= 0 && Number(inputs.directorSalary) >= 0
      : Number(inputs.dividendsTaken) >= 0;

  return (
    <div className="space-y-3">
      <Card title={`LTD input step ${step + 1} of 2`} subtitle="Director-shareholder company with no employees.">
        {step === 0 ? (
          <div className="space-y-4">
            <Field label="Annual sales" hint="Example: 78000">
              <input
                type="number"
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.annualRevenue}
                onChange={(e) => update('annualRevenue', Number(e.target.value))}
              />
            </Field>
            <Field label="Allowable business costs" hint="Example: software, travel, accountant fees">
              <input
                type="number"
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.allowableBusinessCosts}
                onChange={(e) => update('allowableBusinessCosts', Number(e.target.value))}
              />
            </Field>
            <Field label="Director salary" hint="Example: 12570">
              <input
                type="number"
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.directorSalary}
                onChange={(e) => update('directorSalary', Number(e.target.value))}
              />
            </Field>
          </div>
        ) : (
          <div className="space-y-4">
            <Field label="Dividends taken" hint="Example: 24000">
              <input
                type="number"
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.dividendsTaken}
                onChange={(e) => update('dividendsTaken', Number(e.target.value))}
              />
            </Field>
            <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
              Keep dividends within post-tax company profits to avoid over-drawing from the company.
            </p>
          </div>
        )}

        <div className="mt-4 flex gap-2">
          {step > 0 ? (
            <button className="w-1/2 rounded-xl border border-slate-300 bg-white font-semibold" onClick={() => setStep(0)}>
              Back
            </button>
          ) : null}
          <button
            className="w-full rounded-xl bg-teal-700 font-semibold text-white disabled:bg-slate-300"
            onClick={() => setStep(step === 0 ? 1 : 1)}
            disabled={!stepValid || step === 1}
          >
            {step === 0 ? 'Continue' : 'Inputs ready'}
          </button>
        </div>
      </Card>

      <Card title="LTD company report" subtitle="Simple breakdown for planning company tax and drawings.">
        <div className="divide-y divide-slate-100">
          <SummaryRow label="Operating profit before salary" value={formatGBP(report.operatingProfitBeforeSalary)} tone="text-good" />
          <SummaryRow label="Company profit before Corporation Tax" value={formatGBP(report.companyProfitBeforeTax)} tone="text-slate-900" />
          <SummaryRow label="Estimated Corporation Tax" value={formatGBP(report.corporationTax)} tone="text-bad" />
          <SummaryRow label="Company profit after tax" value={formatGBP(report.companyProfitAfterTax)} tone="text-good" />
          <SummaryRow label="Estimated dividend tax (director)" value={formatGBP(report.dividendTax)} tone="text-bad" />
          <SummaryRow label="Estimated salary tax (director)" value={formatGBP(report.salaryTax)} tone="text-bad" />
          <SummaryRow label="Total estimated tax burden" value={formatGBP(report.totalTaxBurden)} tone="text-bad" />
          <SummaryRow label="Post-tax reserve available" value={formatGBP(report.distributableReserve)} tone="text-good" />
        </div>
      </Card>

      <Card title="LTD filing checklist" subtitle="What a director-shareholder company usually needs.">
        <ul className="space-y-2 text-sm text-slate-700">
          <li>Annual accounts to Companies House.</li>
          <li>Corporation Tax return (CT600) to HMRC.</li>
          <li>Corporation Tax payment (normally due 9 months and 1 day after year end).</li>
          <li>Confirmation Statement to Companies House.</li>
          <li>Director Self Assessment for salary/dividends.</li>
        </ul>
        <div className="mt-3 space-y-1 text-sm">
          <a className="block text-teal-700 underline" href={HMRC_LINKS.companyAccounts}>
            Companies House annual accounts
          </a>
          <a className="block text-teal-700 underline" href={HMRC_LINKS.corporationTax}>
            Corporation Tax guidance
          </a>
          <a className="block text-teal-700 underline" href={HMRC_LINKS.confirmationStatement}>
            Confirmation Statement guidance
          </a>
        </div>
      </Card>
    </div>
  );
};

const EmployeeReportPanel = () => {
  const [step, setStep] = useState(0);
  const [inputs, setInputs] = useState({
    payType: 'hourly',
    annualSalary: 30000,
    hourlyRate: 18,
    hoursPerWeek: 37.5,
    daysPerWeek: 5,
    breaksPaid: false,
    breakMinutesPerDay: 30,
    pensionEnabled: true
  });

  const report = useEmployeeCostReport(inputs);
  const update = (key, value) => setInputs((prev) => ({ ...prev, [key]: value }));

  const stepValid =
    step === 0
      ? Number(inputs.hoursPerWeek) > 0 && (inputs.payType === 'salary' ? Number(inputs.annualSalary) > 0 : Number(inputs.hourlyRate) > 0)
      : step === 1
        ? Number(inputs.daysPerWeek) > 0 && Number(inputs.breakMinutesPerDay) >= 0
        : true;

  return (
    <div className="space-y-3">
      <Card title={`Employee input step ${step + 1} of 3`} subtitle="Salary/hourly setup with break and pension options.">
        {step === 0 ? (
          <div className="space-y-4">
            <Field label="Pay type" hint="Choose annual salary or hourly pay">
              <select
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.payType}
                onChange={(e) => update('payType', e.target.value)}
              >
                <option value="hourly">Hourly</option>
                <option value="salary">Salary</option>
              </select>
            </Field>

            {inputs.payType === 'salary' ? (
              <Field label="Annual salary" hint="Example: 30000">
                <input
                  type="number"
                  className="w-full rounded-xl border border-slate-300 px-3"
                  value={inputs.annualSalary}
                  onChange={(e) => update('annualSalary', Number(e.target.value))}
                />
              </Field>
            ) : (
              <Field label="Hourly pay" hint="Example: 18.00">
                <input
                  type="number"
                  className="w-full rounded-xl border border-slate-300 px-3"
                  value={inputs.hourlyRate}
                  onChange={(e) => update('hourlyRate', Number(e.target.value))}
                />
              </Field>
            )}

            <Field label="Hours per week" hint="Example: 37.5">
              <input
                type="number"
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.hoursPerWeek}
                onChange={(e) => update('hoursPerWeek', Number(e.target.value))}
              />
            </Field>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="space-y-4">
            <Field label="Days per week" hint="Example: 5">
              <input
                type="number"
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.daysPerWeek}
                onChange={(e) => update('daysPerWeek', Number(e.target.value))}
              />
            </Field>
            <Field label="Are breaks paid?" hint="Paid breaks count as paid working time">
              <select
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.breaksPaid ? 'yes' : 'no'}
                onChange={(e) => update('breaksPaid', e.target.value === 'yes')}
              >
                <option value="no">No, breaks are unpaid</option>
                <option value="yes">Yes, breaks are paid</option>
              </select>
            </Field>
            <Field label="Break minutes per day" hint="Example: 30">
              <input
                type="number"
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.breakMinutesPerDay}
                onChange={(e) => update('breakMinutesPerDay', Number(e.target.value))}
              />
            </Field>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-4">
            <Field label="Auto-enrol pension" hint="Include minimum employer pension cost">
              <select
                className="w-full rounded-xl border border-slate-300 px-3"
                value={inputs.pensionEnabled ? 'yes' : 'no'}
                onChange={(e) => update('pensionEnabled', e.target.value === 'yes')}
              >
                <option value="yes">Yes, include employer pension</option>
                <option value="no">No pension cost included</option>
              </select>
            </Field>
            <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
              This estimate includes Income Tax, employee NI, employer NI, and optional employer pension.
            </p>
          </div>
        ) : null}

        <div className="mt-4 flex gap-2">
          {step > 0 ? (
            <button
              className="w-1/2 rounded-xl border border-slate-300 bg-white font-semibold"
              onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
            >
              Back
            </button>
          ) : null}
          <button
            className="w-full rounded-xl bg-teal-700 font-semibold text-white disabled:bg-slate-300"
            disabled={!stepValid || step === 2}
            onClick={() => setStep((prev) => Math.min(prev + 1, 2))}
          >
            {step === 2 ? 'Inputs ready' : 'Continue'}
          </button>
        </div>
      </Card>

      <Card title="Employee pay and HMRC breakdown" subtitle="What they earn vs what it really costs you.">
        <div className="divide-y divide-slate-100">
          <SummaryRow label="Gross pay (annual)" value={formatGBP(report.annualGross)} tone="text-good" />
          <SummaryRow label="Income Tax (employee)" value={formatGBP(report.incomeTax)} tone="text-bad" />
          <SummaryRow
            label="National Insurance (employee)"
            value={formatGBP(report.employeeNationalInsurance)}
            tone="text-bad"
          />
          <SummaryRow label="National Insurance (employer)" value={formatGBP(report.employerNationalInsurance)} tone="text-bad" />
          <SummaryRow label="Employer pension cost" value={formatGBP(report.pensionEmployer)} tone="text-bad" />
          <SummaryRow label="Net pay to employee (annual)" value={formatGBP(report.yearlyNetPay)} tone="text-good" />
          <SummaryRow label="Total yearly cost to company" value={formatGBP(report.yearlyEmployerCost)} tone="text-bad" />
          <SummaryRow label="Real hourly cost to company" value={formatGBP(report.trueHourlyCost)} tone="text-amber-700" />
        </div>
      </Card>

      <Card title="Daily and weekly view" subtitle="Use this to price your work and hiring decisions.">
        <div className="divide-y divide-slate-100">
          <SummaryRow label="Employee daily gross pay" value={formatGBP(report.dailyGross)} tone="text-good" />
          <SummaryRow label="Employee weekly gross pay" value={formatGBP(report.weeklyGross)} tone="text-good" />
          <SummaryRow label="Employee weekly net pay" value={formatGBP(report.weeklyNet)} tone="text-good" />
          <SummaryRow label="Employee monthly gross pay" value={formatGBP(report.monthlyGross)} tone="text-good" />
          <SummaryRow label="Employee monthly net pay" value={formatGBP(report.monthlyNet)} tone="text-good" />
          <SummaryRow label="Productive hours per week" value={`${report.productiveHoursPerWeek.toFixed(2)} hrs`} tone="text-slate-900" />
        </div>
      </Card>

      <Card title="Payroll compliance links" subtitle="What to run and pay to HMRC.">
        <div className="space-y-1 text-sm">
          <a className="block text-teal-700 underline" href={HMRC_LINKS.payroll}>
            Running payroll (PAYE)
          </a>
          <a className="block text-teal-700 underline" href={HMRC_LINKS.employerNi}>
            Employer National Insurance guidance
          </a>
          <a className="block text-teal-700 underline" href={HMRC_LINKS.workplacePensions}>
            Workplace pensions for employers
          </a>
        </div>
      </Card>
    </div>
  );
};

export const ReportsPage = ({ businessType = 'sole-trader' }) => {
  const [activeSection, setActiveSection] = useState(businessType === 'limited-company' ? 'ltd' : 'employee');

  const description = useMemo(
    () =>
      activeSection === 'ltd'
        ? 'Director-shareholder limited company reporting.'
        : 'Estimate employee wage, HMRC extras, and real company cost.',
    [activeSection]
  );

  return (
    <main className="mx-auto max-w-md space-y-3 px-4 py-4 pb-24">
      <h1 className="text-2xl font-bold">Reports</h1>
      <p className="text-sm text-slate-600">{description}</p>

      <Card>
        <div className="flex gap-2 rounded-2xl bg-slate-100 p-1">
          <SectionTab active={activeSection === 'ltd'} onClick={() => setActiveSection('ltd')}>
            LTD Company
          </SectionTab>
          <SectionTab active={activeSection === 'employee'} onClick={() => setActiveSection('employee')}>
            Employee Cost
          </SectionTab>
        </div>
      </Card>

      {activeSection === 'ltd' ? <LtdReportPanel /> : <EmployeeReportPanel />}

      <p className="rounded-xl bg-slate-100 p-3 text-xs text-slate-700">{DISCLAIMER}</p>
    </main>
  );
};
