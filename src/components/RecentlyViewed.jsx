import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LivePreview from './LivePreview';

const RecentlyViewed = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <section style={{ padding: '4rem 2rem', borderTop: '2px solid var(--black)', backgroundColor: 'var(--yellow)' }} className="bg-dot-pattern">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem' }}>Recently Viewed</h2>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#666' }}>{items.length} item{items.length !== 1 ? 's' : ''}</span>
        </div>

        <div style={{
          display: 'flex',
          gap: '1.5rem',
          overflowX: 'auto',
          paddingBottom: '1rem',
          scrollbarWidth: 'none',
        }}>
          {items.map(product => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="nb-border nb-shadow-sm nb-card bg-white"
              style={{
                flexShrink: 0,
                width: 'clamp(180px, 50vw, 240px)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              {/* Live Preview Thumbnail */}
              <div style={{
                height: '140px',
                overflow: 'hidden',
                borderBottom: '2px solid var(--black)',
                position: 'relative',
              }}>
                <LivePreview productId={product.id} />
                <div style={{
                  position: 'absolute', bottom: '4px', right: '6px',
                  background: 'rgba(0,0,0,0.7)', color: '#ffe17c',
                  fontSize: '0.45rem', fontWeight: 900, letterSpacing: '0.12em',
                  padding: '0.1rem 0.3rem', fontFamily: 'monospace', pointerEvents: 'none',
                }}>● LIVE</div>
              </div>

              {/* Info */}
              <div style={{ padding: '0.75rem 1rem' }}>
                <p style={{ fontWeight: 800, fontSize: '0.85rem', marginBottom: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {product.name}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 900, fontSize: '0.9rem' }}>
                    {product.price === 0 ? 'FREE' : `₹${product.price.toLocaleString('en-IN')}`}
                  </span>
                  <ArrowRight size={14} strokeWidth={3} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewed;
