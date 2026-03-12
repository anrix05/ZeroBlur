import React from 'react';
import { Link } from 'react-router-dom';
import productsData from '../data/products.json';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const TAG_COLORS = {
  Bestseller: { bg: '#ffe17c', text: '#000' },
  Trending:   { bg: '#ff6b35', text: '#fff' },
  Essential:  { bg: '#171e19', text: '#ffe17c' },
  Free:       { bg: '#b7c6c2', text: '#000' },
  New:        { bg: '#000', text: '#ffe17c' },
  Pro:        { bg: '#6200ee', text: '#fff' },
};

const RelatedProducts = ({ currentId, category }) => {
  const related = productsData
    .filter(p => p.id !== currentId && p.category === category)
    .slice(0, 3);

  if (related.length === 0) {
    // fallback: any 3 different products
    const fallback = productsData.filter(p => p.id !== currentId).slice(0, 3);
    if (fallback.length === 0) return null;
    return <RelatedGrid items={fallback} />;
  }

  return <RelatedGrid items={related} />;
};

const RelatedGrid = ({ items }) => (
  <div style={{ marginTop: '4rem' }}>
    <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>You Might Also Like</h2>
    <div className="related-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
      {items.map((product, i) => {
        const tagStyle = TAG_COLORS[product.tag] || { bg: '#b7c6c2', text: '#000' };
        return (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, type: 'spring', stiffness: 200 }}
          >
            <Link
              to={`/product/${product.id}`}
              className="nb-card nb-border nb-shadow-sm bg-white"
              style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}
            >
              {product.tag && (
                <div style={{
                  position: 'absolute', top: '0.75rem', left: '0.75rem',
                  backgroundColor: tagStyle.bg, color: tagStyle.text,
                  padding: '0.15rem 0.5rem', fontFamily: 'var(--font-heading)',
                  fontWeight: 800, fontSize: '0.65rem', textTransform: 'uppercase',
                  border: '2px solid var(--black)', zIndex: 1, letterSpacing: '0.06em',
                }}>
                  {product.tag}
                </div>
              )}
              {/* Image */}
              <div style={{ height: '160px', overflow: 'hidden', borderBottom: '2px solid var(--black)', backgroundColor: 'var(--sage)' }}>
                {product.image ? (
                  <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease', display: 'block' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', backgroundImage: 'radial-gradient(rgba(0,0,0,0.1) 2px, transparent 2px)', backgroundSize: '12px 12px' }} />
                )}
              </div>
              {/* Info */}
              <div style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontWeight: 800, fontSize: '0.9rem' }}>{product.name}</p>
                  <p style={{ fontWeight: 900, fontSize: '1rem', marginTop: '0.2rem' }}>
                    {product.price === 0 ? 'FREE' : `₹${product.price.toLocaleString('en-IN')}`}
                  </p>
                </div>
                <ArrowRight size={18} strokeWidth={3} />
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  </div>
);

export default RelatedProducts;
