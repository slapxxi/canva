const DAYS_IN_YEAR = 365;
const APR = 0.06;
const PAYMENTS_PER_YEAR = 12;

export function calculateLoanTotal(loanAmount: number, days: number) {
  const years = days / DAYS_IN_YEAR;
  const n = years * PAYMENTS_PER_YEAR;
  const r = APR / PAYMENTS_PER_YEAR;

  if (r === 0) {
    return loanAmount;
  }

  const factor = (1 + r) ** n;
  const monthlyPayment = (loanAmount * (r * factor)) / (factor - 1);

  const total = monthlyPayment * n;

  return Math.trunc(total);
}
