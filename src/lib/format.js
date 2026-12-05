// Formatting + mortgage math helpers (US conventions)
export const fmtUSD = (n) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);

export const fmtNum = (n) => new Intl.NumberFormat('en-US').format(n);

/** Monthly principal + interest for a fixed-rate mortgage. */
export function monthlyPI(principal, annualRatePct, years) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

/** Full monthly estimate: P&I + property tax + homeowners insurance + HOA. */
export function monthlyEstimate({ price, downPct = 20, rate = 6.5, years = 30, taxRate = 1.8, insurance = 250, hoa = 0 }) {
  const loan = price * (1 - downPct / 100);
  const pi = monthlyPI(loan, rate, years);
  const tax = (price * taxRate) / 100 / 12;
  return {
    loan,
    pi: Math.round(pi),
    tax: Math.round(tax),
    insurance,
    hoa,
    total: Math.round(pi + tax + insurance + hoa),
  };
}
