import { fmtNum, fmtUSD } from '../lib/format';
import { AGENTS, PHOTOS } from '../data/listings';

const ICONS = {
  bed: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 18h18M3 18v2M21 18v2M6 10V7a2 2 0 012-2h8a2 2 0 012 2v3" />
    </svg>
  ),
  bath: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16v2a5 5 0 01-5 5H9a5 5 0 01-5-5v-2zM6 12V6a2 2 0 012-2h1v8M8 21l-1 1.5M17 21l1 1.5" />
    </svg>
  ),
  sqft: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2M4 12h16" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 shrink-0">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ),
};

export default function ListingCard({ listing, isFav, onToggleFav, onOpen }) {
  const agent = AGENTS.find((a) => a.id === listing.agentId);
  const priceDrop = listing.prevPrice ? listing.prevPrice - listing.price : 0;

  return (
    <article
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      onClick={onOpen}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={PHOTOS[listing.photos[0]]}
          alt={listing.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {listing.isNew && (
            <span className="rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
              New
            </span>
          )}
          {priceDrop > 0 && (
            <span className="rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
              Price drop −{fmtUSD(priceDrop)}
            </span>
          )}
          {listing.openHouse && (
            <span className="rounded-full bg-[#1b2a4a] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow">
              Open house
            </span>
          )}
        </div>
        <button
          type="button"
          aria-label={isFav ? 'Remove from saved homes' : 'Save this home'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFav(listing.id);
          }}
          className={`absolute right-3 top-3 rounded-full p-2 shadow-md transition ${
            isFav
              ? 'bg-red-600 text-white'
              : 'bg-white/90 text-slate-600 hover:bg-white hover:text-red-600'
          }`}
        >
          {ICONS.heart}
        </button>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {listing.photos.length} photos
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xl font-extrabold text-[#1b2a4a] sm:text-2xl">
              {fmtUSD(listing.price)}
            </p>
            {priceDrop > 0 && (
              <p className="text-sm text-slate-400 line-through">{fmtUSD(listing.prevPrice)}</p>
            )}
          </div>
          <p className="whitespace-nowrap rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
            {fmtUSD(Math.round(listing.price / listing.sqft))}/sq ft
          </p>
        </div>

        <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 group-hover:text-[#1b2a4a]">
          {listing.title}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
          {ICONS.pin}
          {listing.address}, {listing.neighborhood}, Austin, TX {listing.zip}
        </p>

        <div className="mt-3 flex items-center gap-4 border-y border-slate-100 py-2.5 text-sm font-semibold text-slate-700">
          <span className="flex items-center gap-1.5">
            {ICONS.bed} {listing.beds} bd
          </span>
          <span className="flex items-center gap-1.5">
            {ICONS.bath} {listing.baths} ba
          </span>
          <span className="flex items-center gap-1.5">
            {ICONS.sqft} {fmtNum(listing.sqft)} sq ft
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1b2a4a] text-[10px] font-bold text-white">
              {agent.initials}
            </span>
            {agent.name}
          </span>
          <span>
            {listing.daysOnMarket === 0
              ? 'Listed today'
              : `${listing.daysOnMarket} days on market`}
          </span>
        </div>
      </div>
    </article>
  );
}
