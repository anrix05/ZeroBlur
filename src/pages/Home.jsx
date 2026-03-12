import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import StatsTicker from '../components/StatsTicker';
import RecentlyViewed from '../components/RecentlyViewed';
import BundleDeals from '../components/BundleDeals';
import { SkeletonGrid } from '../components/SkeletonCard';
import LivePreview from '../components/LivePreview';
import productsData from '../data/products.json';
import { Download, Zap, Star, Search, SlidersHorizontal } from 'lucide-react';

const getRecentlyViewed = () => {
  try { return JSON.parse(localStorage.getItem('zeroblur_recently_viewed')) || []; }
  catch { return []; }
};

const CATEGORIES = ['All', 'UI Kits', 'Code Snippets', 'Templates', 'Icons'];
const SORT_OPTIONS = [
  { label: 'Latest', value: 'latest' },
  { label: 'Price ↑', value: 'price_asc' },
  { label: 'Price ↓', value: 'price_desc' },
  { label: 'Popular', value: 'popular' },
];

// ── Hero Showcase: Infinite Vertical Product Columns ─────────────────────────
const TAG_BG = {
  Bestseller: '#ffe17c', Trending: '#ff6b35', Essential: '#171e19',
  Free: '#b7c6c2', New: '#000000', Pro: '#6200ee',
};
const TAG_TEXT = {
  Bestseller: '#000', Trending: '#fff', Essential: '#ffe17c',
  Free: '#000', New: '#ffe17c', Pro: '#fff',
};

const MiniCard = ({ product }) => (
  <div
    className="nb-border"
    style={{
      backgroundColor: '#fff',
      overflow: 'hidden',
      marginBottom: '12px',
      boxShadow: '4px 4px 0 0 rgba(0,0,0,0.85)',
      borderRadius: '8px',
      minWidth: '200px',
      flexShrink: 0,
    }}
  >
    {/* Live animated preview at mini scale */}
    <div style={{ width: '100%', height: '120px', overflow: 'hidden', borderBottom: '2px solid var(--black)', position: 'relative' }}>
      <LivePreview productId={product.id} />
      <div style={{
        position: 'absolute', bottom: '4px', right: '6px',
        background: 'rgba(0,0,0,0.7)', color: '#ffe17c',
        fontSize: '0.45rem', fontWeight: 900, letterSpacing: '0.12em',
        padding: '0.1rem 0.3rem', fontFamily: 'monospace', pointerEvents: 'none',
      }}>● LIVE</div>
    </div>
    <div style={{ padding: '0.6rem 0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
      <div style={{ minWidth: 0 }}>
        {product.tag && (
          <span style={{
            display: 'inline-block', fontSize: '0.55rem', fontFamily: 'var(--font-heading)',
            fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em',
            padding: '0.1rem 0.35rem', marginBottom: '0.25rem',
            backgroundColor: TAG_BG[product.tag] || '#ccc',
            color: TAG_TEXT[product.tag] || '#000',
            border: '1.5px solid var(--black)',
          }}>
            {product.tag}
          </span>
        )}
        <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.75rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</p>
      </div>
      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '0.85rem', flexShrink: 0 }}>
        {product.price === 0 ? 'FREE' : `₹${product.price.toLocaleString('en-IN')}`}
      </span>
    </div>
  </div>
);

const InfiniteColumn = ({ products, direction }) => {
  // Duplicate items so the loop is seamless
  const doubled = [...products, ...products];
  return (
    <div style={{ overflow: 'hidden', height: '420px', flex: 1 }}>
      <div className={direction === 'up' ? 'animate-scroll-up' : 'animate-scroll-down'}>
        {doubled.map((p, i) => (
          <MiniCard key={`${p.id}-${i}`} product={p} />
        ))}
      </div>
    </div>
  );
};

const HeroShowcase = () => {
  const col1 = productsData.filter((_, i) => i % 2 === 0);
  const col2 = productsData.filter((_, i) => i % 2 === 1);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 90 }}
      className="hero-showcase-container"
      style={{ position: 'relative', perspective: '1000px' }}
    >
      {/* Top/bottom fade masks */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, var(--yellow) 0%, transparent 18%, transparent 82%, var(--yellow) 100%)',
      }} />

      {/* The two columns */}
      <div className="hero-showcase-columns" style={{ display: 'flex', gap: '12px', overflow: 'hidden' }}>
        <InfiniteColumn products={col1} direction="up" />
        <InfiniteColumn products={col2} direction="down" />
      </div>
    </motion.div>
  );
};
// ─────────────────────────────────────────────────────────────────────────────


const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState(searchParams.get('filter') || 'All');
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [sort, setSort] = useState('latest');
  const [isLoading, setIsLoading] = useState(true);
  const searchRef = useRef(null);

  // Sync filter + search from URL on load/change
  useEffect(() => {
    const f = searchParams.get('filter');
    const s = searchParams.get('q');
    if (f) {
      setFilter(f);
      // Auto-scroll if a filter is explicitly set from a link
      setTimeout(() => {
        document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    if (s) setSearch(s);
  }, [searchParams]);

  // Simulate initial load skeleton (600ms)
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  // Sync filter + search to URL params
  useEffect(() => {
    const params = {};
    if (filter && filter !== 'All') params.filter = filter;
    if (search) params.q = search;
    setSearchParams(params, { replace: true });
  }, [filter, search]);

  // Apply filter when navigating from nav links
  useEffect(() => {
    if (location.state?.filterCategory) {
      setFilter(location.state.filterCategory);
      setTimeout(() => {
        document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [location.state]);

  // Keyboard shortcut: press '/' to focus search
  useEffect(() => {
    const handler = (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        searchRef.current?.focus();
        document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const recentlyViewed = getRecentlyViewed().slice(0, 4);

  const displayedProducts = useMemo(() => {
    let result = productsData;

    // Category filter
    if (filter !== 'All') result = result.filter(p => p.category === filter);

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tag && p.tag.toLowerCase().includes(q))
      );
    }

    // Sort
    const sorted = [...result];
    if (sort === 'price_asc') sorted.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') sorted.sort((a, b) => b.price - a.price);
    else if (sort === 'popular') sorted.sort((a, b) => parseFloat(b.sales) - parseFloat(a.sales));
    // 'latest' = original order

    return sorted;
  }, [filter, search, sort]);

  return (
    <div className="page-enter" style={{ paddingTop: '72px' }}>
      {/* ── Hero ── */}
      <section className="bg-yellow bg-dot-pattern" style={{ borderBottom: '2px solid var(--black)', padding: '5rem 2rem 3rem' }}>
        <div className="hero-grid" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="nb-border" style={{ display: 'inline-block', padding: '0.25rem 0.75rem', marginBottom: '1.5rem', backgroundColor: 'var(--black)', color: 'var(--yellow)', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                ✦ Now Live — Season 01 Drop
              </div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 1.05, marginBottom: '1.5rem' }}>
                STOP BUILDING<br/>BORING&nbsp;WEBSITES.
              </h1>
              <p style={{ fontSize: '1.15rem', marginBottom: '2rem', maxWidth: '420px', fontWeight: 500, lineHeight: 1.6 }}>
                Premium, high-contrast assets for creators who want to make an impact. No rounded caps. No soft shadows.
              </p>
              <div className="hero-actions-row" style={{ marginTop: '2rem' }}>
                <Button size="lg" variant="primary" onClick={() => document.getElementById('marketplace').scrollIntoView({ behavior: 'smooth' })}>
                  Explore Assets ↓
                </Button>
                <Button 
                  size="lg" 
                  variant="ghost" 
                  style={{ border: '2px solid var(--black)' }}
                  onClick={() => navigate('/license')}
                >
                  View License
                </Button>
              </div>
            </motion.div>
          </div>

          {/* ── Hero Showcase: animated product cycle ── */}
          <HeroShowcase />

        </div>
      </section>

      {/* ── Stats Ticker ── */}
      <StatsTicker />

      {/* ── Marquee ── */}
      <section className="bg-charcoal" style={{ borderBottom: '2px solid var(--black)', overflow: 'hidden', padding: '1.25rem 0' }}>
        <div style={{ whiteSpace: 'nowrap', opacity: 0.45 }}>
          <span className="animate-marquee" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--sage)' }}>
            UI KITS &nbsp;•&nbsp; CODE SNIPPETS &nbsp;•&nbsp; NOTION TEMPLATES &nbsp;•&nbsp; FIGMA ASSETS &nbsp;•&nbsp; ICON PACKS &nbsp;•&nbsp; DESIGN SYSTEMS &nbsp;•&nbsp; CSS UTILITIES &nbsp;•&nbsp;
            UI KITS &nbsp;•&nbsp; CODE SNIPPETS &nbsp;•&nbsp; NOTION TEMPLATES &nbsp;•&nbsp; FIGMA ASSETS &nbsp;•&nbsp; ICON PACKS &nbsp;•&nbsp; DESIGN SYSTEMS &nbsp;•&nbsp; CSS UTILITIES &nbsp;•&nbsp;
          </span>
        </div>
      </section>

      {/* ── Marketplace Grid ── */}
      <section id="marketplace" className="bg-white" style={{ padding: '6rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

          {/* Header row */}
          <div className="marketplace-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="latest-drops-h2" style={{ fontSize: '3rem' }}>Latest Drops</h2>

            {/* Search + Sort */}
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {/* Search Box */}
              <div className="nb-border" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', backgroundColor: 'var(--white)', boxShadow: 'var(--shadow-sm)' }}>
                <Search size={16} strokeWidth={2.5} color="#888" />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search assets..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{
                    border: 'none',
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    width: '100%',
                    minWidth: '120px',
                    backgroundColor: 'transparent',
                  }}
                />
                {search ? (
                  <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', lineHeight: 1 }}>✕</button>
                ) : (
                  <span style={{ fontSize: '0.7rem', color: '#ccc', fontFamily: 'monospace', userSelect: 'none' }}>/</span>
                )}
              </div>

              {/* Sort Dropdown */}
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <SlidersHorizontal size={16} strokeWidth={2.5} />
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="nb-border"
                  style={{
                    padding: '0.5rem 0.75rem',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    backgroundColor: 'var(--white)',
                    cursor: 'pointer',
                    appearance: 'none',
                    boxShadow: 'var(--shadow-sm)',
                    paddingRight: '2rem',
                  }}
                >
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`nb-border ${filter === cat ? 'bg-charcoal text-white' : 'bg-white text-black'}`}
                style={{
                  padding: '0.4rem 1rem',
                  borderRadius: '999px',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  transition: 'all 0.1s',
                  boxShadow: filter === cat ? '2px 2px 0 0 var(--black)' : 'none',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results or empty state */}
          {isLoading ? (
            <SkeletonGrid count={6} />
          ) : displayedProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', border: '2px dashed var(--black)' }}>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>No results.</p>
              <p style={{ color: '#888' }}>Try a different search or category.</p>
              <button onClick={() => { setSearch(''); setFilter('All'); }} style={{ marginTop: '1rem', fontFamily: 'var(--font-heading)', fontWeight: 700, textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}>
                Clear filters
              </button>
            </div>
          ) : (
          <div className="marketplace-grid">
              {displayedProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-charcoal text-white" style={{ padding: '6rem 2rem', borderTop: '2px solid var(--black)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '4rem', textAlign: 'center' }}>How It Works</h2>
          <div className="how-it-works-grid">
            {[
              { num: '01', Icon: Download, title: 'Find Your Asset', body: 'Browse our highly curated list of premium resources built for brutalist designs.' },
              { num: '02', Icon: Zap, title: 'Instant Purchase', body: 'No accounts required. Secure checkout via Stripe with instant download links.' },
              { num: '03', Icon: Star, title: 'Build Faster', body: 'Import into Figma, React, or Notion and immediately level up your workflow.' },
            ].map(({ num, Icon, title, body }) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className="nb-border"
                style={{ padding: '2rem', position: 'relative', backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <div style={{ position: 'absolute', top: '-1rem', left: '1.25rem', background: 'var(--yellow)', color: 'var(--black)', padding: '0.3rem 0.6rem', fontWeight: 900, border: '2px solid var(--black)', fontSize: '0.875rem' }}>{num}</div>
                <Icon size={44} color="var(--sage)" style={{ marginBottom: '1rem', marginTop: '0.75rem' }} />
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ color: '#aaa', lineHeight: 1.6 }}>{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Recently Viewed ── */}
      <RecentlyViewed items={recentlyViewed} />

      {/* ── Bundle Deals ── */}
      <BundleDeals />

    </div>
  );
};

export default Home;
