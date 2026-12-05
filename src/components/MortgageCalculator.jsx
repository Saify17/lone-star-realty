import { useMemo, useState } from 'react';
import { fmtUSD, monthlyEstimate } from '../lib/format';

/** Interactive monthly payment calculator (P&I + tax + insurance + HOA). */
export default function MortgageCalculator({ price, hoa = 0 }) {
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);

  const est = useMemo(
    () =>
      monthlyEstimate({
        price,
        downPct,
        rate,
        years,
        taxRate: 1.8,
        insurance: 250,
        hoa,
      }),
    [price, downPct, rate, years, hoa],
  );

  const rows = [
    { label: 'Principal & interest', value: est.pi },
    { label: 'Property taxes (1.8% / yr)', value: est.tax },
    { label: "Homeowners insurance", value: est.insurance },
    ...(hoa > 0 ? [{ label: 'HOA dues', value: est.hoa }] : []),
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-bold text-slate-900">Monthly payment estimate</h3>
      <p className="mt-0.5 text-sm text-slate-500">
        For {fmtUSD(price)} · {years}-year fixed · taxes at Travis County’s 1.8% rate
      </p>

      <div className="mt-4 space-y-4">
        <label className="block">
          <span className="flex justify-between text-sm font-medium text-slate-700">
            <span>Down payment</span>
            <span className="text-slate-900">
              {downPct}% · {fmtUSD((price * downPct) / 100)}
            </span>
          </span>
          <input
            type="range"
            min="0"
            max="50"
            step="5"
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            className="mt-2 w-full accent-[#1b2a4a]"
            aria-label="Down payment percent"
          />
        </label>

        <label className="block">
          <span className="flex justify-between text-sm font-medium text-slate-700">
            <span>Interest rate</span>
            <span className="text-slate-900">{rate.toFixed(2)}%</span>
          </span>
          <input
            type="range"
            min="3"
            max="10"
            step="0.125"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="mt-2 w-full accent-[#1b2a4a]"
            aria-label="Interest rate"
          />
        </label>

        <div>
          <span className="text-sm font-medium text-slate-700">Loan term</span>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[30, 20, 15].map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYears(y)}
                className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                  years === y
                    ? 'border-[#1b2a4a] bg-[#1b2a4a] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                }`}
              >
                {y} years
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 p-4">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium text-slate-600">Estimated monthly</span>
          <span className="text-2xl font-extrabold text-[#1b2a4a]">
            {fmtUSD(est.total)}
            <span className="text-sm font-medium text-slate-500"> /mo</span>
          </span>
        </div>
        <div className="mt-3 space-y-1.5 border-t border-slate-200 pt-3">
          {rows.map((r) => (
            <div key={r.label} className="flex justify-between text-sm">
              <span className="text-slate-600">{r.label}</span>
              <span className="font-semibold text-slate-800">{fmtUSD(r.value)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-slate-200 pt-1.5 text-sm">
            <span className="text-slate-600">Loan amount</span>
            <span className="font-semibold text-slate-800">{fmtUSD(est.loan)}</span>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          Estimate only — not a lending offer. Rates, taxes, and insurance vary by
          lender and property. Ask your agent for a lender introduction.
        </p>
      </div>
    </div>
  );
}
