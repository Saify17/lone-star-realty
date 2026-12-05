import { useEffect, useState } from 'react';
import { fmtNum, fmtUSD, monthlyEstimate } from '../lib/format';
import { AGENTS, LISTINGS, PHOTOS } from '../data/listings';
import MortgageCalculator from './MortgageCalculator';

const CHECK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="h-4 w-4 shrink-0 text-emerald-600">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

/**
 * Full-screen property detail: gallery, facts, description, features,
 * schools, mortgage calculator, agent card + tour form, similar homes.
 */
export default function DetailModal({
  listing,
  isFav,
  onToggleFav,
  onClose,
  onOpen,
}) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', message: '' });
  const [sent, setSent] = useState(false);
  const [shared, setShared] = useState(false);

  const agent = AGENTS.find((a) => a.id === listing.agentId);
  const est = monthlyEstimate({ price: listing.price, hoa: listing.hoa });
  const priceDrop = listing.prevPrice ? listing.prevPrice - listing.price : 0;

  const similar = LISTINGS.filter(
    (l) =>
      l.id !== listing.id &&
      (l.neighborhood === listing.neighborhood || l.type === listing.type),
  ).slice(0, 3);

  useEffect(() => {
    setPhotoIdx(0);
    setSent(false);
    setShared(false);
    setForm({ name: '', email: '', phone: '', date: '', message: '' });
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setPhotoIdx((i) => (i + 1) % listing.photos.length);
      if (e.key === 'ArrowLeft')
        setPhotoIdx((i) => (i - 1 + listing.photos.length) % listing.photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [listing, onClose]);

  const submitTour = (e) => {
    e.preventDefault();
    const reqs = JSON.parse(localStorage.getItem('lsr-tour-requests') || '[]');
    reqs.push({ listingId: listing.id, ...form, at: new Date().toISOString() });
    localStorage.setItem('lsr-tour-requests', JSON.stringify(reqs));
    setSent(true);
  };

  const share = async () => {
    const text = `${listing.title} — ${fmtUSD(listing.price)} · ${listing.address}, Austin, TX`;
    try {
      await navigator.clipboard.writeText(text);
      setShared(true);
      setTimeout(() => setShared(false), 2500);
    } catch {
      setShared(false);
    }
  };

  const facts = [
    { label: 'Property type', value: listing.type },
    { label: 'Year built', value: listing.yearBuilt },
    { label: 'Lot size', value: listing.lotLabel },
    { label: 'Parking', value: listing.parking },
    { label: 'HOA dues', value: listing.hoa ? `${fmtUSD(listing.hoa)}/mo` : 'None' },
    { label: 'Days on market', value: listing.daysOnMarket },
  ];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={listing.title}
      onClick={onClose}
    >
      <div
        className="relative mx-auto my-4 w-[min(1100px,calc(100%-1.5rem))] overflow-hidden rounded-3xl bg-white shadow-2xl sm:my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Gallery */}
        <div className="relative aspect-[16/10] bg-slate-900 sm:aspect-[16/8]">
          <img
            src={PHOTOS[listing.photos[photoIdx]]}
            alt={`${listing.title} — photo ${photoIdx + 1}`}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-3 top-3 rounded-full bg-black/55 p-2.5 text-white backdrop-blur-sm transition hover:bg-black/75"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <div className="absolute left-3 top-3 flex gap-1.5">
            {listing.isNew && (
              <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">New</span>
            )}
            {priceDrop > 0 && (
              <span className="rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
                Price drop −{fmtUSD(priceDrop)}
              </span>
            )}
            {listing.openHouse && (
              <span className="rounded-full bg-[#1b2a4a] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">Open house</span>
            )}
          </div>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => setPhotoIdx((i) => (i - 1 + listing.photos.length) % listing.photos.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white backdrop-blur-sm transition hover:bg-black/75"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => setPhotoIdx((i) => (i + 1) % listing.photos.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white backdrop-blur-sm transition hover:bg-black/75"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {photoIdx + 1} / {listing.photos.length}
          </span>
        </div>
        <div className="flex gap-2 overflow-x-auto p-3">
          {listing.photos.map((p, i) => (
            <button
              key={p}
              type="button"
              onClick={() => setPhotoIdx(i)}
              aria-label={`View photo ${i + 1}`}
              className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg transition ${
                i === photoIdx ? 'ring-2 ring-[#c9a227] ring-offset-2' : 'opacity-70 hover:opacity-100'
              }`}
            >
              <img src={PHOTOS[p]} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>

        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_340px]">
          {/* Left column */}
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-3xl font-extrabold text-[#1b2a4a] sm:text-4xl">
                  {fmtUSD(listing.price)}
                </p>
                {priceDrop > 0 && (
                  <p className="mt-1 text-sm text-slate-500">
                    Was <span className="line-through">{fmtUSD(listing.prevPrice)}</span> · save{' '}
                    {fmtUSD(priceDrop)}
                  </p>
                )}
                <p className="mt-1 text-sm font-medium text-slate-500">
                  Est. {fmtUSD(est.total)}/mo · {fmtUSD(Math.round(listing.price / listing.sqft))} per sq ft
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={share}
                  className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  {shared ? '✓ Copied!' : 'Share'}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleFav(listing.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isFav
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'border border-slate-300 text-slate-700 hover:border-red-400 hover:text-red-600'
                  }`}
                >
                  {isFav ? '♥ Saved' : '♡ Save home'}
                </button>
              </div>
            </div>

            <h2 className="mt-4 text-2xl font-bold text-slate-900">{listing.title}</h2>
            <p className="mt-1 text-slate-500">
              {listing.address}, {listing.neighborhood}, Austin, TX {listing.zip}
            </p>
            {listing.openHouse && (
              <p className="mt-2 inline-block rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-800">
                🏠 Open house: {listing.openHouse}
              </p>
            )}

            <div className="mt-5 grid grid-cols-3 gap-3 text-center sm:grid-cols-6">
              {[
                { v: listing.beds, l: 'Bedrooms' },
                { v: listing.baths, l: 'Bathrooms' },
                { v: fmtNum(listing.sqft), l: 'Sq ft' },
                { v: listing.lotLabel, l: 'Lot' },
                { v: listing.yearBuilt, l: 'Built' },
                { v: listing.type, l: 'Type' },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-slate-50 px-2 py-3">
                  <p className="text-base font-extrabold text-slate-900 sm:text-lg">{s.v}</p>
                  <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mt-8 text-lg font-bold text-slate-900">About this home</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{listing.description}</p>
            <p className="mt-3 rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
              {listing.highlight}
            </p>

            <h3 className="mt-8 text-lg font-bold text-slate-900">Features & amenities</h3>
            <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {listing.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                  {CHECK}
                  {f}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-lg font-bold text-slate-900">Property details</h3>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 rounded-2xl border border-slate-200 p-4 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {f.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-slate-800">{f.value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-8 text-lg font-bold text-slate-900">Schools & walkability</h3>
            <div className="mt-3 space-y-2">
              {listing.schools.map((s) => (
                <div key={s.name} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{s.name}</p>
                    <p className="text-xs text-slate-500">{s.level} · Public</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                    {s.rating}/10
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">Walk Score®</p>
                  <p className="text-xs text-slate-500">
                    {listing.walkScore >= 90
                      ? 'Walker’s Paradise — daily errands on foot'
                      : listing.walkScore >= 70
                        ? 'Very Walkable — most errands on foot'
                        : listing.walkScore >= 50
                          ? 'Somewhat Walkable — some errands on foot'
                          : 'Car-Dependent — most errands need a car'}
                  </p>
                </div>
                <span className="rounded-full bg-[#1b2a4a] px-2.5 py-1 text-xs font-bold text-white">
                  {listing.walkScore}
                </span>
              </div>
            </div>

            <div className="mt-8">
              <MortgageCalculator price={listing.price} hoa={listing.hoa} />
            </div>

            {similar.length > 0 && (
              <>
                <h3 className="mt-10 text-lg font-bold text-slate-900">Similar homes you may like</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {similar.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onOpen(s)}
                      className="overflow-hidden rounded-xl border border-slate-200 text-left transition hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <img src={PHOTOS[s.photos[0]]} alt={s.title} className="aspect-[16/10] w-full object-cover" />
                      <div className="p-3">
                        <p className="font-extrabold text-[#1b2a4a]">{fmtUSD(s.price)}</p>
                        <p className="mt-0.5 truncate text-sm font-medium text-slate-700">{s.title}</p>
                        <p className="text-xs text-slate-500">
                          {s.beds} bd · {s.baths} ba · {fmtNum(s.sqft)} sq ft
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right column — agent + tour form */}
          <aside className="space-y-5 lg:sticky lg:top-0 lg:self-start">
            <div className="rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1b2a4a] text-lg font-bold text-white">
                  {agent.initials}
                </span>
                <div>
                  <p className="font-bold text-slate-900">{agent.name}</p>
                  <p className="text-sm text-slate-500">{agent.role}</p>
                  <p className="text-sm text-slate-500">
                    ★ {agent.rating} · {agent.reviews} reviews · {agent.years} yrs
                  </p>
                </div>
              </div>
              <a
                href={`tel:${agent.phone.replace(/[^0-9]/g, '')}`}
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#1b2a4a] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#24365c]"
              >
                📞 Call {agent.phone}
              </a>
              <p className="mt-2 text-center text-xs text-slate-400">
                {agent.name.split(' ')[0]} typically replies within 1 hour
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-5 shadow-sm">
              {sent ? (
                <div className="py-4 text-center">
                  <p className="text-3xl">✓</p>
                  <p className="mt-2 font-bold text-slate-900">Tour request sent!</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {agent.name.split(' ')[0]} will confirm your visit for{' '}
                    {form.date || 'your preferred date'} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-4 text-sm font-semibold text-[#1b2a4a] underline"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={submitTour}>
                  <h3 className="font-bold text-slate-900">Schedule a tour</h3>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Free, no obligation — in person or by video call.
                  </p>
                  <div className="mt-4 space-y-3">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#1b2a4a] focus:ring-2 focus:ring-[#1b2a4a]/20"
                    />
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Email address"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#1b2a4a] focus:ring-2 focus:ring-[#1b2a4a]/20"
                    />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Phone (optional)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#1b2a4a] focus:ring-2 focus:ring-[#1b2a4a]/20"
                    />
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#1b2a4a] focus:ring-2 focus:ring-[#1b2a4a]/20"
                    />
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Anything we should know? (financing, timeline, questions…)"
                      className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#1b2a4a] focus:ring-2 focus:ring-[#1b2a4a]/20"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#c9a227] px-4 py-3 text-sm font-bold text-[#1b2a4a] transition hover:bg-[#d9b23a]"
                    >
                      Request a tour
                    </button>
                    <p className="text-center text-xs text-slate-400">
                      Your details stay private — never sold or shared.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
