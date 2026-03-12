import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { X, Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const WishlistSlideIn = () => {
  const { wishlistItems, isWishlistOpen, setIsWishlistOpen, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  if (!isWishlistOpen) return null;

  const handleMoveToCart = (item) => {
    addToCart(item);
    toggleWishlist(item);
    addToast({ message: `Moved to cart!`, icon: '🛒', type: 'success' });
  };

  return (
    <>
      <div
        onClick={() => setIsWishlistOpen(false)}
        style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 90 }}
      />
      <div
        className="bg-white nb-border panel-slide-in"
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0,
          width: '100%', maxWidth: '400px',
          zIndex: 100,
          boxShadow: '-8px 0 0 0 var(--black)',
          display: 'flex', flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div style={{ padding: '1.5rem 2rem', borderBottom: '2px solid var(--black)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--sage)' }}>
          <h2 style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Heart size={20} fill="currentColor" /> Wishlist ({wishlistItems.length})
          </h2>
          <button onClick={() => setIsWishlistOpen(false)} className="nb-button bg-charcoal text-white nb-border nb-shadow-sm" style={{ padding: '0.4rem 0.6rem', borderRadius: '0.5rem' }}>
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flexGrow: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <AnimatePresence>
            {wishlistItems.length === 0 ? (
              <div style={{ textAlign: 'center', paddingTop: '3rem', color: '#888' }}>
                <Heart size={48} strokeWidth={1} style={{ marginBottom: '1rem', opacity: 0.3 }} />
                <p style={{ fontWeight: 700 }}>Your wishlist is empty.</p>
              </div>
            ) : wishlistItems.map(item => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="nb-border"
                style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
              >
                {/* Thumbnail */}
                {item.image ? (
                  <img src={item.image} alt={item.name} style={{ width: '56px', height: '56px', objectFit: 'cover', border: '2px solid var(--black)', flexShrink: 0 }} />
                ) : (
                  <div style={{ width: '56px', height: '56px', backgroundColor: 'var(--sage)', border: '2px solid var(--black)', flexShrink: 0 }} />
                )}

                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link to={`/product/${item.id}`} onClick={() => setIsWishlistOpen(false)}>
                    <h4 style={{ fontWeight: 800, fontSize: '0.9rem', marginBottom: '0.2rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</h4>
                  </Link>
                  <p style={{ fontWeight: 900, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                    {item.price === 0 ? 'FREE' : `$${item.price}`}
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => handleMoveToCart(item)}
                      className="nb-button bg-charcoal text-white nb-border nb-shadow-sm"
                      style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', borderRadius: '6px', gap: '0.3rem' }}
                    >
                      <ShoppingCart size={12} /> Add to Cart
                    </button>
                    <button
                      onClick={() => toggleWishlist(item)}
                      style={{ fontSize: '0.75rem', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-heading)', color: '#888' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default WishlistSlideIn;
