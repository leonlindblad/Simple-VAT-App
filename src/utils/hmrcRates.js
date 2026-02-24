export const HMRC_LINKS = {
  vatNotice700: 'https://www.gov.uk/guidance/vat-guide-notice-700',
  flatRateScheme: 'https://www.gov.uk/vat-flat-rate-scheme/how-much-you-pay',
  vatReturns: 'https://www.gov.uk/vat-returns',
  incomeTaxRates: 'https://www.gov.uk/income-tax-rates',
  nationalInsurance: 'https://www.gov.uk/self-employed-national-insurance-rates',
  businessExpenses: 'https://www.gov.uk/expenses-if-youre-self-employed',
  corporationTax: 'https://www.gov.uk/corporation-tax',
  companyAccounts: 'https://www.gov.uk/annual-accounts',
  confirmationStatement: 'https://www.gov.uk/file-your-confirmation-statement-with-companies-house',
  payroll: 'https://www.gov.uk/running-payroll',
  employerNi: 'https://www.gov.uk/national-insurance-rates-letters',
  workplacePensions: 'https://www.gov.uk/workplace-pensions-employers'
};

export const VAT_RATES = [
  { label: '0% (zero-rated)', value: 0 },
  { label: '5% (reduced)', value: 5 },
  { label: '20% (standard)', value: 20 },
  { label: 'Exempt (no VAT charged)', value: 'exempt' },
  { label: 'Outside scope (not part of VAT)', value: 'outside' }
];

export const FLAT_RATE_TABLE = [
  { trade: 'IT consultants & software services', rate: 14.5 },
  { trade: 'Management consultants', rate: 14 },
  { trade: 'Architects, civil engineers, surveyors', rate: 14.5 },
  { trade: 'Photographers', rate: 11 },
  { trade: 'Retail food, confectionery, newspapers', rate: 4 }
];

export const EXPENSE_CATEGORIES = [
  {
    key: 'travel',
    label: 'Travel (trains, flights, taxis)',
    claimability: 'claimable',
    why: 'Business journeys are normally allowable because they are directly for work.',
    hmrcRef: HMRC_LINKS.businessExpenses
  },
  {
    key: 'car-fuel',
    label: 'Car fuel - if business use only',
    claimability: 'partial',
    why: 'Only the business-use share is allowable; personal mileage cannot be claimed.',
    hmrcRef: HMRC_LINKS.businessExpenses
  },
  {
    key: 'home-office',
    label: 'Home office costs',
    claimability: 'claimable',
    why: 'You can claim flat-rate or actual business-use home costs.',
    hmrcRef: HMRC_LINKS.businessExpenses
  },
  {
    key: 'client-entertainment',
    label: 'Client entertainment',
    claimability: 'non-claimable',
    why: 'Entertaining clients is not an allowable deduction for tax relief.',
    hmrcRef: HMRC_LINKS.businessExpenses
  },
  {
    key: 'equipment',
    label: 'Equipment & tools',
    claimability: 'claimable',
    why: 'Items you buy for business work are usually allowable.',
    hmrcRef: HMRC_LINKS.businessExpenses
  },
  {
    key: 'software',
    label: 'Software & subscriptions',
    claimability: 'claimable',
    why: 'Business software and subscriptions are usually allowable running costs.',
    hmrcRef: HMRC_LINKS.businessExpenses
  },
  {
    key: 'clothing',
    label: 'Clothing (unless a uniform)',
    claimability: 'non-claimable',
    why: 'Everyday clothing is not allowable even if worn for work.',
    hmrcRef: HMRC_LINKS.businessExpenses
  },
  {
    key: 'mobile-phone',
    label: 'Mobile phone - business portion',
    claimability: 'partial',
    why: 'Claim only the business-use share of phone and data costs.',
    hmrcRef: HMRC_LINKS.businessExpenses
  }
];
