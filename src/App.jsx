import { useEffect, useMemo, useState } from 'react';
import { AGENCY, LISTINGS, PHOTOS } from './data/listings';
import { fmtUSD } from './lib/format';
import ListingCard from './components/ListingCard';
import DetailModal from './components/DetailModal';
import MortgageCalculator from './components/MortgageCalculator';
import {
  Agents,
  Footer,
  Neighborhoods,
  SellEstimator,
  StatsStrip,
  Testimonials,
} from './components/Sections';

const FAV_KEY = 'lsr-favorites';
const NEIGHBORHOOD_OPTIONS = [
  'All',
  ...Array.from(new Set(LISTINGS.map((l) => l.neighborhood))).sort(),
];
const TYPE_OPTIONS = ['All', 'Single Family', 'Condo', 'Townhome'];

function loadFavs() {
  try {
    return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
  } catch {
    return new Set();
  }
}

export default function App() {
  const [query, setQuery] = useState('');
  const [neighborhood, setNeighborhood] = useState('All');
  const [type, setType] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minBeds, setMinBeds] = useState('Any');
  const [minBaths, setMinBaths] = useState('Any');
  const [sort, setSort] = useState('featured');
  const [savedOnly, setSavedOnly] = useState(false);
  const [favorites, setFavorites] = useState(loadFavs);
  const [selected, setSelected] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favorites]));
  }, [favorites]);

  const toggleFav = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = LISTINGS.filter((l) => {
      if (savedOnly && !favorites.has(l.id)) return false;
      if (neighborhood !== 'All' && l.neighborhood !== neighborhood) return false;
      if (type !== 'All' && l.type !== type) return false;
      if (minPrice && l.price < Number(minPrice)) return false;
      if (maxPrice && l.price > Number(maxPrice)) return false;
      if (minBeds !== 'Any' && l.beds < Number(minBeds)) return false;
      if (minBaths !== 'Any' && l.baths < Number(minBaths)) return false;
      if (q) {
        const hay = `${l.title} ${l.address} ${l.neighborhood} ${l.zip} ${l.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list = [...list].sort((a, b) => a.daysOnMarket - b.daysOnMarket);
        break;
      case 'sqft-desc':
        list = [...list].sort((a, b) => b.sqft - a.sqft);
        break;
      default:
        list = [...list].sort(
          (a, b) => Number(b.isNew) - Number(a.isNew) || a.daysOnMarket - b.daysOnMarket,
        );
    }
    return list;
  }, [query, neighborhood, type, minPrice, maxPrice, minBeds, minBaths, sort, savedOnly, favorites]);

  const clearFilters = () => {
    setQuery('');
    setNeighborhood('All');
    setType('All');
    setMinPrice('');
    setMaxPrice('');
    setMinBeds('Any');
    setMinBaths('Any');
    setSort('featured');
    setSavedOnly(false);
  };

  const hasActiveFilters =
    query || neighborhood !== 'All' || type !== 'All' || minPrice || maxPrice ||
    minBeds !== 'Any' || minBaths !== 'Any' || savedOnly;

  const scrollToListings = () =>
    document.getElementById('buy')?.scrollIntoView({ behavior: 'smooth' });

  const pickNeighborhood = (name) => {
    setNeighborhood(name);
    setSavedOnly(false);
    scrollToListings();
  };

  const contactAgent = (agent) => {
    window.location.href = `mailto:${agent.email}?subject=${encodeURIComponent(
      'Home inquiry — Lone Star Realty',
    )}`;
  };

  const selectCls =
    'rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#1b2a4a] focus:ring-2 focus:ring-[#1b2a4a]/20';

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5" onClick={(e) => e.preventDefault()}>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1b2a4a] text-xl text-[#c9a227]">
              ★
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-extrabold tracking-tight text-[#1b2a4a]">
                Lone Star Realty
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Austin, Texas
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 lg:flex">
            <a href="#buy" className="hover:text-[#1b2a4a]">Buy</a>
            <a href="#neighborhoods" className="hover:text-[#1b2a4a]">Neighborhoods</a>
            <a href="#agents" className="hover:text-[#1b2a4a]">Agents</a>
            <a href="#sell" className="hover:text-[#1b2a4a]">Sell</a>
            <a href="#calculator" className="hover:text-[#1b2a4a]">Mortgage calculator</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSavedOnly((v) => !v);
                scrollToListings();
              }}
              className={`hidden items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition sm:flex ${
                savedOnly
                  ? 'border-red-500 bg-red-50 text-red-600'
                  : 'border-slate-300 text-slate-700 hover:border-red-400 hover:text-red-600'
              }`}
            >
              ♥ Saved ({favorites.size})
            </button>
            <a
              href={`tel:${AGENCY.phone.replace(/[^0-9]/g, '')}`}
              className="hidden rounded-full bg-[#1b2a4a] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#24365c] md:block"
            >
              {AGENCY.phone}
            </a>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenu((v) => !v)}
              className="rounded-lg border border-slate-300 p-2 text-slate-700 lg:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
        {mobileMenu && (
          <nav className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
            <div className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
              <a href="#buy" onClick={() => setMobileMenu(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Buy</a>
              <a href="#neighborhoods" onClick={() => setMobileMenu(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Neighborhoods</a>
              <a href="#agents" onClick={() => setMobileMenu(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Agents</a>
              <a href="#sell" onClick={() => setMobileMenu(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Sell</a>
              <a href="#calculator" onClick={() => setMobileMenu(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Mortgage calculator</a>
              <a href={`tel:${AGENCY.phone.replace(/[^0-9]/g, '')}`} className="rounded-lg bg-[#1b2a4a] px-3 py-2.5 text-center font-bold text-white">
                Call {AGENCY.phone}
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <img
          src={PHOTOS.hero}
          alt="Modern Austin home at dusk"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0e2233]/85 via-[#0e2233]/60 to-[#0e2233]/25" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#e8c96a]">
            Austin · Texas Hill Country
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Find your place in Austin.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
            Houses, condos, and townhomes from Downtown to Lakeway — with honest
            pricing, real photos, and agents who answer the phone.
          </p>

          {/* Hero search */}
          <div className="mt-8 max-w-3xl rounded-2xl bg-white p-3 shadow-2xl">
            <div className="grid gap-2 sm:grid-cols-[1fr_150px_170px_auto]">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && scrollToListings()}
                placeholder="Search by neighborhood, street, or ZIP…"
                aria-label="Search homes"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#1b2a4a] focus:ring-2 focus:ring-[#1b2a4a]/20"
              />
              <select value={type} onChange={(e) => setType(e.target.value)} className={selectCls} aria-label="Property type">
                {TYPE_OPTIONS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className={selectCls}
                aria-label="Maximum price"
              >
                <option value="">Max price — any</option>
                <option value="500000">Up to $500K</option>
                <option value="750000">Up to $750K</option>
                <option value="1000000">Up to $1M</option>
                <option value="1500000">Up to $1.5M</option>
              </select>
              <button
                type="button"
                onClick={scrollToListings}
                className="rounded-xl bg-[#c9a227] px-6 py-3 text-sm font-bold text-[#1b2a4a] transition hover:bg-[#d9b23a]"
              >
                Search →
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {['Zilker', 'Westlake Hills', 'Round Rock', 'Downtown'].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => pickNeighborhood(n)}
                className="rounded-full border border-white/40 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
              >
                {n} →
              </button>
            ))}
          </div>
        </div>
      </section>

      <StatsStrip />

      {/* Listings */}
      <main id="buy" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#c9a227]">Homes for sale</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {savedOnly ? 'Your saved homes' : 'Austin homes for sale'}
            </h2>
            <p className="mt-1 text-slate-500">
              {results.length} {results.length === 1 ? 'home' : 'homes'} · from{' '}
              {fmtUSD(449000)} to {fmtUSD(1850000)} · updated daily
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className="rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-slate-400 lg:hidden"
          >
            {filtersOpen ? 'Hide filters ✕' : 'Filters & sort ⚙'}
          </button>
        </div>

        {/* Filter bar */}
        <div className={`${filtersOpen ? 'block' : 'hidden'} mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:block`}>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Neighborhood
              <select value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)} className={`${selectCls} mt-1 w-full`}>
                {NEIGHBORHOOD_OPTIONS.map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Type
              <select value={type} onChange={(e) => setType(e.target.value)} className={`${selectCls} mt-1 w-full`}>
                {TYPE_OPTIONS.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Min price
              <select value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className={`${selectCls} mt-1 w-full`}>
                <option value="">No min</option>
                <option value="400000">$400K</option>
                <option value="600000">$600K</option>
                <option value="800000">$800K</option>
                <option value="1000000">$1M</option>
                <option value="1500000">$1.5M</option>
              </select>
            </label>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Max price
              <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className={`${selectCls} mt-1 w-full`}>
                <option value="">No max</option>
                <option value="500000">$500K</option>
                <option value="750000">$750K</option>
                <option value="1000000">$1M</option>
                <option value="1500000">$1.5M</option>
                <option value="2000000">$2M</option>
              </select>
            </label>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Beds
              <select value={minBeds} onChange={(e) => setMinBeds(e.target.value)} className={`${selectCls} mt-1 w-full`}>
                <option>Any</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
              </select>
            </label>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Baths
              <select value={minBaths} onChange={(e) => setMinBaths(e.target.value)} className={`${selectCls} mt-1 w-full`}>
                <option>Any</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
              </select>
            </label>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value)} className={`${selectCls} mt-1 w-full`}>
                <option value="featured">Featured</option>
                <option value="newest">Newest listed</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="sqft-desc">Largest first</option>
              </select>
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`rounded-full border px-3.5 py-2 text-sm font-semibold transition ${
                savedOnly
                  ? 'border-red-500 bg-red-50 text-red-600'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-red-400 hover:text-red-600'
              }`}
            >
              ♥ Saved only ({favorites.size})
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-full border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
              >
                Clear all filters ✕
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {results.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((l) => (
              <ListingCard
                key={l.id}
                listing={l}
                isFav={favorites.has(l.id)}
                onToggleFav={toggleFav}
                onOpen={() => setSelected(l)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-4xl">🏡</p>
            <p className="mt-3 text-lg font-bold text-slate-900">No homes match those filters</p>
            <p className="mt-1 text-slate-500">
              Try widening the price range or clearing the neighborhood filter.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-xl bg-[#1b2a4a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#24365c]"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>

      <Neighborhoods onPick={pickNeighborhood} />
      <SellEstimator />
      <Agents onContact={contactAgent} />
      <Testimonials />

      {/* Standalone mortgage calculator */}
      <section id="calculator" className="scroll-mt-20 bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#c9a227]">Plan your budget</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              What can you afford in Austin?
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              The median Austin home in our current listings is{' '}
              <strong>{fmtUSD(752000)}</strong>. Try the calculator with that price — or
              open any listing and the calculator fills in that home’s price
              automatically.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex gap-2"><span className="font-bold text-emerald-600">✓</span> Travis County property tax averages about 1.8% a year — included above.</li>
              <li className="flex gap-2"><span className="font-bold text-emerald-600">✓</span> First-time buyers: Texas offers down-payment help through TSAHC — ask us how.</li>
              <li className="flex gap-2"><span className="font-bold text-emerald-600">✓</span> A 20% down payment avoids PMI; less is fine too — the calculator shows the difference.</li>
              <li className="flex gap-2"><span className="font-bold text-emerald-600">✓</span> We will introduce you to a local lender for a real pre-approval — free, same day.</li>
            </ul>
          </div>
          <MortgageCalculator price={752000} hoa={0} />
        </div>
      </section>

      <Footer />

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-2 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:hidden">
        <button
          type="button"
          onClick={() => {
            setSavedOnly((v) => !v);
            scrollToListings();
          }}
          className="flex-1 rounded-xl border border-slate-300 py-2.5 text-sm font-bold text-slate-700"
        >
          ♥ Saved ({favorites.size})
        </button>
        <a
          href={`tel:${AGENCY.phone.replace(/[^0-9]/g, '')}`}
          className="flex-1 rounded-xl bg-[#1b2a4a] py-2.5 text-center text-sm font-bold text-white"
        >
          📞 Call us
        </a>
      </div>

      {selected && (
        <DetailModal
          listing={selected}
          isFav={favorites.has(selected.id)}
          onToggleFav={toggleFav}
          onClose={() => setSelected(null)}
          onOpen={(l) => setSelected(l)}
        />
      )}
    </div>
  );
}
