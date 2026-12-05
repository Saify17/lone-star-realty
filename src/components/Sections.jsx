import { useMemo, useState } from 'react';
import { fmtUSD } from '../lib/format';
import { AGENCY, AGENTS, NEIGHBORHOODS, PRICE_PER_SQFT, PHOTOS, TESTIMONIALS } from '../data/listings';

export function StatsStrip() {
  const stats = [
    { value: '212+', label: 'Homes sold in 2025' },
    { value: '$148M', label: 'Total sales volume' },
    { value: '6 days', label: 'Average days on market' },
    { value: '4.9 ★', label: 'Average client rating' },
  ];
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl font-extrabold text-[#1b2a4a]">{s.value}</p>
            <p className="mt-1 text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Neighborhoods({ onPick }) {
  return (
    <section id="neighborhoods" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-[#c9a227]">Explore Austin</p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Find your neighborhood
          </h2>
          <p className="mt-2 max-w-2xl text-slate-500">
            From downtown condos to hill-country estates — every corner of Austin has a
            different feel. Tap a neighborhood to see its homes.
          </p>
        </div>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {NEIGHBORHOODS.map((n) => (
          <button
            key={n.name}
            type="button"
            onClick={() => onPick(n.name)}
            className="group relative overflow-hidden rounded-2xl text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <img
              src={PHOTOS[n.photo]}
              alt={n.name}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xl font-extrabold">{n.name}</p>
              <p className="mt-0.5 text-sm text-white/85">{n.vibe}</p>
              <p className="mt-2 text-sm font-semibold">
                Median {fmtUSD(n.median)} · {n.homes} homes for sale →
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export function Agents({ onContact }) {
  return (
    <section id="agents" className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-widest text-[#c9a227]">Meet the team</p>
        <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Local agents who know Austin block by block
        </h2>
        <p className="mt-2 max-w-2xl text-slate-500">
          No call centers, no hand-offs. You work with one agent from the first tour to
          the closing table.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {AGENTS.map((a) => (
            <article key={a.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1b2a4a] text-xl font-bold text-white">
                  {a.initials}
                </span>
                <div>
                  <p className="text-lg font-bold text-slate-900">{a.name}</p>
                  <p className="text-sm text-slate-500">{a.role}</p>
                  <p className="text-sm font-semibold text-amber-600">
                    ★ {a.rating} · {a.reviews} reviews
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{a.bio}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {a.specialties.map((s) => (
                  <span key={s} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    {s}
                  </span>
                ))}
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-sm text-slate-500">
                {a.sales} homes sold · {a.years} years in Austin
              </p>
              <div className="mt-4 flex gap-2">
                <a
                  href={`tel:${a.phone.replace(/[^0-9]/g, '')}`}
                  className="flex-1 rounded-xl bg-[#1b2a4a] px-3 py-2.5 text-center text-sm font-bold text-white transition hover:bg-[#24365c]"
                >
                  Call {a.phone}
                </a>
                <button
                  type="button"
                  onClick={() => onContact(a)}
                  className="flex-1 rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Email {a.name.split(' ')[0]}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-widest text-[#c9a227]">Client stories</p>
      <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
        What Austin buyers & sellers say
      </h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-amber-500" aria-label="5 out of 5 stars">★★★★★</p>
            <blockquote className="mt-3 flex-1 leading-relaxed text-slate-700">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c9a227] text-sm font-bold text-[#1b2a4a]">
                {t.initials}
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">{t.name}</p>
                <p className="text-xs text-slate-500">{t.detail}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function SellEstimator() {
  const [neighborhood, setNeighborhood] = useState('Zilker');
  const [sqft, setSqft] = useState(2200);
  const [beds, setBeds] = useState(3);
  const [baths, setBaths] = useState(2);
  const [condition, setCondition] = useState('Good');
  const [show, setShow] = useState(false);

  const estimate = useMemo(() => {
    const factor = condition === 'Excellent' ? 1.06 : condition === 'Needs work' ? 0.92 : 1.0;
    const base = PRICE_PER_SQFT[neighborhood] * sqft * factor;
    const bedBathAdj = (beds - 3) * 12000 + (baths - 2) * 8000;
    const mid = Math.round((base + bedBathAdj) / 1000) * 1000;
    return { low: Math.round(mid * 0.96), mid, high: Math.round(mid * 1.04) };
  }, [neighborhood, sqft, beds, baths, condition]);

  const inputCls =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#1b2a4a] focus:ring-2 focus:ring-[#1b2a4a]/20';

  return (
    <section id="sell" className="relative overflow-hidden py-16">
      <img src={PHOTOS['sell-bg']} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[#1b2a4a]/85" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="text-white">
          <p className="text-sm font-bold uppercase tracking-widest text-[#c9a227]">Selling?</p>
          <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">What’s your Austin home worth?</h2>
          <p className="mt-3 leading-relaxed text-white/85">
            Get an instant ballpark in seconds. Then book a free walkthrough and we will
            price it from real, recent sales on your street — not a guess from an
            algorithm.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/90">
            <li className="flex gap-2"><span className="text-[#c9a227]">✓</span> Free, no-obligation valuation walkthrough</li>
            <li className="flex gap-2"><span className="text-[#c9a227]">✓</span> Professional photos & 3D tour included</li>
            <li className="flex gap-2"><span className="text-[#c9a227]">✓</span> Our listings average 99% of asking price</li>
            <li className="flex gap-2"><span className="text-[#c9a227]">✓</span> Sold in 6 days on average in 2025</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-xl">
          <h3 className="text-lg font-bold text-slate-900">Instant home-value estimate</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-700">
              Neighborhood
              <select value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} className={`${inputCls} mt-1`}>
                {Object.keys(PRICE_PER_SQFT).map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Living area (sq ft)
              <input type="number" min="500" max="12000" step="50" value={sqft} onChange={(e) => setSqft(Number(e.target.value) || 0)} className={`${inputCls} mt-1`} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Bedrooms
              <select value={beds} onChange={(e) => setBeds(Number(e.target.value))} className={`${inputCls} mt-1`}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Bathrooms
              <select value={baths} onChange={(e) => setBaths(Number(e.target.value))} className={`${inputCls} mt-1`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
              Condition
              <div className="mt-1 grid grid-cols-3 gap-2">
                {['Needs work', 'Good', 'Excellent'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCondition(c)}
                    className={`rounded-lg border px-2 py-2 text-sm font-semibold transition ${
                      condition === c
                        ? 'border-[#1b2a4a] bg-[#1b2a4a] text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </label>
          </div>

          {!show ? (
            <button
              type="button"
              onClick={() => setShow(true)}
              className="mt-5 w-full rounded-xl bg-[#c9a227] px-4 py-3 text-sm font-bold text-[#1b2a4a] transition hover:bg-[#d9b23a]"
            >
              See my estimate →
            </button>
          ) : (
            <div className="mt-5 rounded-xl bg-slate-50 p-4 text-center">
              <p className="text-sm text-slate-500">Your home could be worth around</p>
              <p className="mt-1 text-3xl font-extrabold text-[#1b2a4a]">{fmtUSD(estimate.mid)}</p>
              <p className="mt-1 text-sm text-slate-500">
                Likely range: {fmtUSD(estimate.low)} – {fmtUSD(estimate.high)}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Sample estimate from neighborhood $/sq ft averages — a real valuation
                needs a walkthrough. Book a free one and get the exact number.
              </p>
              <a
                href={`tel:${AGENCY.phone.replace(/[^0-9]/g, '')}`}
                className="mt-4 inline-block rounded-xl bg-[#1b2a4a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#24365c]"
              >
                Book a free valuation · {AGENCY.phone}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#141d33] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <p className="flex items-center gap-2 text-lg font-extrabold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#c9a227] text-[#1b2a4a]">★</span>
            Lone Star Realty
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {AGENCY.tagline} Serving Austin and the surrounding hill country since 2011.
          </p>
          <p className="mt-3 text-sm text-slate-400">{AGENCY.license}</p>
        </div>
        <div>
          <p className="font-bold text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#buy" className="hover:text-white">Homes for sale</a></li>
            <li><a href="#neighborhoods" className="hover:text-white">Neighborhoods</a></li>
            <li><a href="#agents" className="hover:text-white">Our agents</a></li>
            <li><a href="#sell" className="hover:text-white">Sell your home</a></li>
            <li><a href="#calculator" className="hover:text-white">Mortgage calculator</a></li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Neighborhoods</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NEIGHBORHOODS.map((n) => (
              <li key={n.name}>
                <a href="#buy" className="hover:text-white">{n.name}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>{AGENCY.address}</li>
            <li>
              <a href={`tel:${AGENCY.phone.replace(/[^0-9]/g, '')}`} className="hover:text-white">
                {AGENCY.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${AGENCY.email}`} className="hover:text-white">
                {AGENCY.email}
              </a>
            </li>
            <li>{AGENCY.hours}</li>
          </ul>
          <p className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-400">
            Phone & email shown are placeholders for this demo site.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Lone Star Realty. Equal Housing Opportunity.</p>
          <p>Sample portfolio website — listings and agents are fictional.</p>
        </div>
      </div>
    </footer>
  );
}
