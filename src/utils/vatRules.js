import { HMRC_LINKS } from './hmrcRates';

export const VAT_SCHEMES = [
  {
    id: 'standard',
    label: 'Standard VAT accounting',
    summary: 'You record VAT based on invoice dates (normal scheme).'
  },
  {
    id: 'flat-rate',
    label: 'Flat Rate Scheme',
    summary: 'You pay a fixed percent of gross turnover instead of reclaiming most purchase VAT.'
  },
  {
    id: 'cash-accounting',
    label: 'Cash Accounting Scheme',
    summary: 'You account for VAT only when money is actually paid or received.'
  },
  {
    id: 'annual',
    label: 'Annual Accounting Scheme',
    summary: 'You submit one VAT return per year with advance payments.'
  }
];

export const VAT_PERIODS = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' }
];

export const DISCLAIMER =
  'This app provides guidance only. Consult a qualified accountant for advice specific to your situation.';

export const COMPLIANCE_NOTES = [
  `VAT logic references HMRC VAT Notice 700: ${HMRC_LINKS.vatNotice700}`,
  'Making Tax Digital integration hooks are stubbed for a later API connection.'
];
