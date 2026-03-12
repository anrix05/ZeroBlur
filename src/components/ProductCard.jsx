import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { ArrowRight, Heart } from 'lucide-react';
import LivePreview from './LivePreview';

const TAG_COLORS = {
  Bestseller: { bg: '#ffe17c', text: '#000' },
  Trending:   { bg: '#ff6b35', text: '#fff' },
  Essential:  { bg: '#171e19', text: '#ffe17c' },
  Free:       { bg: '#b7c6c2', text: '#000' },
  New:        { bg: '#000', text: '#ffe17c' },
  Pro:        { bg: '#6200ee', text: '#fff' },
};

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToast } = useToast();
  const tagStyle = TAG_COLORS[product.tag] || { bg: '#b7c6c2', text: '#000' };
  const wishlisted = isWishlisted(product.id);

  const handleHeartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    addToast({
      message: wishlisted ? `Removed from wishlist` : `Added to wishlist!`,
      icon: wishlisted ? '💔' : '❤️',
      type: 'wishlist',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.25, delay: (index % 3) * 0.08, type: 'spring', stiffness: 220, damping: 20 }}
      style={{ height: '100%' }}
    >
      <Link
        to={`/product/${product.id}`}
        className="nb-card nb-border nb-shadow-sm bg-white"
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Tag Badge */}
        {product.tag && (
          <div style={{
            position: 'absolute', top: '1rem', left: '1rem',
            backgroundColor: tagStyle.bg, color: tagStyle.text,
            padding: '0.2rem 0.6rem',
            fontFamily: 'var(--font-heading)', fontWeight: 800,
            fontSize: '0.7rem', textTransform: 'uppercase',
            letterSpacing: '0.08em', border: '2px solid var(--black)', zIndex: 1,
          }}>
            {product.tag}
          </div>
        )}

        {/* Wishlist Heart */}
        <button
          onClick={handleHeartClick}
          style={{
            position: 'absolute', top: '0.85rem', right: '0.85rem',
            zIndex: 2, background: 'white', border: '2px solid var(--black)',
            width: '32px', height: '32px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', borderRadius: '4px',
            boxShadow: '2px 2px 0 0 var(--black)',
            color: wishlisted ? '#e53935' : '#000',
            transition: 'var(--transition-snappy)',
          }}
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={15} fill={wishlisted ? '#e53935' : 'none'} strokeWidth={2.5} />
        </button>

        {/* Live Animated Preview */}
        <div
          className="card-icon-box"
          style={{
            height: '240px',
            borderBottom: '2px solid var(--black)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <LivePreview productId={product.id} />
          {/* "LIVE" badge */}
          <div style={{
            position:'absolute', bottom:'0.6rem', right:'0.6rem',
            background: 'rgba(0,0,0,0.75)', color:'#ffe17c',
            fontSize:'0.55rem', fontWeight:900, letterSpacing:'0.12em',
            padding:'0.15rem 0.5rem', border:'1.5px solid rgba(255,225,124,0.4)',
            fontFamily:'monospace', pointerEvents:'none',
          }}>● LIVE</div>
        </div>

        {/* Content */}
        <div style={{ padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '0.6rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <span style={{
                fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase',
                backgroundColor: 'var(--sage)', padding: '0.2rem 0.5rem',
                border: '2px solid var(--black)', borderRadius: '999px',
                marginBottom: '0.4rem', display: 'inline-block', letterSpacing: '0.05em',
              }}>
                {product.category}
              </span>
              <h3 style={{ fontSize: '1.1rem', lineHeight: 1.2 }}>{product.name}</h3>
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: 900, whiteSpace: 'nowrap' }}>
              {product.price === 0 ? 'FREE' : `₹${product.price.toLocaleString('en-IN')}`}
            </span>
          </div>

          <p style={{ color: '#555', fontSize: '0.83rem', lineHeight: 1.6, flexGrow: 1 }}>
            {product.description}
          </p>

          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            paddingTop: '0.75rem', borderTop: '2px dashed var(--black)',
          }}>
            <span style={{ fontSize: '0.78rem', color: '#888', fontWeight: 700 }}>
              ⬇ {Number(product.sales).toLocaleString()} sales
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 800, fontSize: '0.875rem' }}>
              View Details <ArrowRight size={14} strokeWidth={3} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
