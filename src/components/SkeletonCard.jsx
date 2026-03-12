import React from 'react';

// Shimmer skeleton for a product card
const SkeletonCard = () => (
  <div
    className="nb-border"
    style={{
      backgroundColor: '#fff',
      overflow: 'hidden',
      borderRadius: '0.75rem',
      boxShadow: '4px 4px 0 0 var(--black)',
    }}
  >
    {/* Image placeholder */}
    <div
      className="skeleton-shimmer"
      style={{ width: '100%', height: '220px', backgroundColor: '#e8e8e8' }}
    />
    <div style={{ padding: '1.25rem' }}>
      {/* Tag pill */}
      <div className="skeleton-shimmer" style={{ width: '72px', height: '22px', borderRadius: '999px', marginBottom: '0.75rem', backgroundColor: '#e8e8e8' }} />
      {/* Title */}
      <div className="skeleton-shimmer" style={{ width: '85%', height: '18px', marginBottom: '0.5rem', backgroundColor: '#e8e8e8' }} />
      <div className="skeleton-shimmer" style={{ width: '60%', height: '14px', marginBottom: '1.25rem', backgroundColor: '#e8e8e8' }} />
      {/* Divider */}
      <div style={{ borderTop: '2px solid #f0f0f0', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="skeleton-shimmer" style={{ width: '60px', height: '14px', backgroundColor: '#e8e8e8' }} />
        <div className="skeleton-shimmer" style={{ width: '80px', height: '36px', borderRadius: '0.5rem', backgroundColor: '#e8e8e8' }} />
      </div>
    </div>
  </div>
);

export const SkeletonGrid = ({ count = 6 }) => (
  <div className="marketplace-grid">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default SkeletonCard;
