export const INITIAL_VALUES = { amount: '500000', rate: '10.5', tenure: '5' };

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function validateLoan(values) {
  const errors = {};
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);

  if (!values.amount || Number.isNaN(amount) || amount < 1000 || amount > 100000000) {
    errors.amount = 'Enter an amount between ₹1,000 and ₹10 crore.';
  }
  if (values.rate === '' || Number.isNaN(rate) || rate < 0 || rate > 100) {
    errors.rate = 'Enter an annual rate between 0% and 100%.';
  }
  if (!values.tenure || Number.isNaN(tenure) || !Number.isInteger(tenure) || tenure < 1 || tenure > 50) {
    errors.tenure = 'Enter whole years between 1 and 50.';
  }

  return errors;
}

export function calculateEmi(values) {
  const principal = Number(values.amount);
  const monthlyRate = Number(values.rate) / 1200;
  const months = Number(values.tenure) * 12;
  const emi = monthlyRate === 0
    ? principal / months
    : (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
  const totalPayment = emi * months;

  return { emi, totalPayment, totalInterest: totalPayment - principal };
}
