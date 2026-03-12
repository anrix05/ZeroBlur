import React from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { Package, ShoppingBag, Zap } from 'lucide-react';
import productsData from '../data/products.json';
import { motion } from 'framer-motion';
import LivePreview from './LivePreview';

const BUNDLES = [
  {
    id: 'bundle-designer',
    name: 'Designer Starter Pack',
    description: 'Everything you need to go from wireframe to polished UI. Components, grids, and icons — all Neo-Brutalist.',
    productIds: ['ui-kit-dark-mode', 'ui-kit-wireframe', 'icon-pack-geometric'],
    savings: '35%',
  },
  {
    id: 'bundle-freelancer',
    name: 'Freelancer Power Bundle',
    description: 'Land more clients and ship faster. OS templates, motion presets, and bento grid system in one go.',
    productIds: ['notion-template-freelance', 'code-snippet-animate', 'code-snippet-grid'],
    savings: '42%',
  },
];

const BundleCard = ({ bundle, index }) => {
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const products = bundle.productIds
    .map(id => productsData.find(p => p.id === id))
    .filter(Boolean);

  const originalTotal = products.reduce((sum, p) => sum + p.price, 0);
  const discountMultiplier = 1 - parseFloat(bundle.savings) / 100;
  const bundlePrice = (originalTotal * discountMultiplier).toFixed(2);

  const handleAddBundle = () => {
    products.forEach(p => addToCart(p));
    addToast({ message: `${bundle.name} added! 🎉`, icon: '📦', type: 'success' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="nb-border"
      style={{
        backgroundColor: '#fff',
        boxShadow: '6px 6px 0 0 var(--black)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Savings badge */}
      <div style={{
        position: 'absolute', top: 0, right: 0, zIndex: 3,
        backgroundColor: 'var(--charcoal)', color: 'var(--yellow)',
        padding: '0.35rem 1rem', fontFamily: 'var(--font-heading)',
        fontWeight: 900, fontSize: '0.8rem',
        borderLeft: '2px solid var(--black)', borderBottom: '2px solid var(--black)',
      }}>
        SAVE {bundle.savings}
      </div>

      {/* Live preview strip — 3 mini previews side by side */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        borderBottom: '2px solid var(--black)',
        height: '180px',
        overflow: 'hidden',
      }}>
        {products.map((p, i) => (
          <div key={p.id} style={{
            overflow: 'hidden',
            borderRight: i < products.length - 1 ? '2px solid var(--black)' : 'none',
            position: 'relative',
          }}>
            <LivePreview productId={p.id} />
            {/* Product name caption */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'rgba(0,0,0,0.72)',
              padding: '0.2rem 0.4rem',
              fontSize: '0.5rem', fontWeight: 800, color: '#ffe17c',
              fontFamily: 'var(--font-heading)',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>
              {p.name}
            </div>
          </div>
        ))}
      </div>

      {/* Text + CTA */}
      <div style={{ padding: '1.5rem 1.75rem' }}>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{bundle.name}</h3>
        <p style={{ color: '#555', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
          {bundle.description}
        </p>

        {/* Pricing + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '2rem' }}>₹{Math.round(bundlePrice).toLocaleString('en-IN')}</span>
            <span style={{ marginLeft: '0.5rem', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'line-through', color: '#888' }}>₹{originalTotal.toLocaleString('en-IN')}</span>
          </div>
          <button
            onClick={handleAddBundle}
            className="nb-button bg-charcoal text-white nb-border nb-shadow-sm"
            style={{
              padding: '0.85rem 1.75rem',
              fontWeight: 900,
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              flex: '1 0 200px'
            }}
          >
            <ShoppingBag size={18} /> Add Bundle
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const BundleDeals = () => (
  <section className="bg-dot-pattern" style={{ padding: '6rem 2rem', borderTop: '2px solid var(--black)', borderBottom: '2px solid var(--black)' }}>
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ backgroundColor: 'var(--charcoal)', padding: '0.5rem 0.75rem', border: '2px solid var(--black)' }}>
            <Package size={24} color="var(--yellow)" />
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1 }}>Bundle Deals</h2>
        </div>
        <div className="nb-border" style={{ marginLeft: 'auto', padding: '0.35rem 0.9rem', backgroundColor: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Zap size={14} fill="var(--yellow)" color="var(--yellow)" /> Limited time
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {BUNDLES.map((bundle, i) => (
          <BundleCard key={bundle.id} bundle={bundle} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default BundleDeals;
