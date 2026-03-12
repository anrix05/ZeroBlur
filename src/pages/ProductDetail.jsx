import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import productsData from '../data/products.json';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { ArrowLeft, Check, Star, Heart, ShoppingCart, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import RecentlyViewed from '../components/RecentlyViewed';
import ReviewsSection from '../components/ReviewsSection';
import RelatedProducts from '../components/RelatedProducts';
import LivePreview from '../components/LivePreview';

const RECENTLY_VIEWED_KEY = 'zeroblur_recently_viewed';

const getRecentlyViewed = () => {
  try { return JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY)) || []; }
  catch { return []; }
};

const addToRecentlyViewed = (product) => {
  const existing = getRecentlyViewed().filter(p => p.id !== product.id);
  const updated = [product, ...existing].slice(0, 5);
  localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(updated));
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToast } = useToast();

  const product = productsData.find(p => p.id === id);
  const wishlisted = product ? isWishlisted(product.id) : false;

  // Track recently viewed (excludes self)
  const recentlyViewed = getRecentlyViewed().filter(p => p.id !== id).slice(0, 4);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) addToRecentlyViewed(product);
  }, [id, product]);

  const handleAddToCart = () => {
    addToCart(product);
    addToast({ message: 'Added to cart!', icon: '🛒', type: 'success' });
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    addToast({
      message: wishlisted ? 'Removed from wishlist' : 'Added to wishlist!',
      icon: wishlisted ? '💔' : '❤️',
      type: 'wishlist',
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      addToast({ message: 'Link copied!', icon: '🔗', type: 'success' });
    }).catch(() => {
      addToast({ message: 'Copy failed — share manually', icon: '⚠️', type: 'remove' });
    });
  };

  if (!product) {
    return (
      <div style={{ paddingTop: '100px', textAlign: 'center', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
        <h2 style={{ fontSize: '3rem' }}>404.</h2>
        <p>Product not found.</p>
        <Link to="/" style={{ fontWeight: 800, textDecoration: 'underline' }}>← Back to store</Link>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh', backgroundColor: 'var(--white)' }}>

      {/* Back Button */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 2rem 0' }}>
        <button onClick={() => navigate(-1)}
          className="nb-button bg-white nb-border nb-shadow-sm"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '0.75rem', fontWeight: 800 }}>
          <ArrowLeft size={16} /> Back
        </button>
      </div>

      <section style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>

        {/* Bento Grid */}
        <div className="product-bento" style={{ marginBottom: '4rem' }}>

          {/* Main Visual — Live Animated Preview */}
          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="nb-border nb-shadow-lg product-detail-img"
            style={{
              gridRow: 'span 2', minHeight: '420px',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <LivePreview productId={product.id} />
            {/* LIVE badge */}
            <div style={{
              position: 'absolute', top: '1rem', right: '1rem',
              background: 'rgba(0,0,0,0.8)', color: '#ffe17c',
              fontSize: '0.65rem', fontWeight: 900, letterSpacing: '0.12em',
              padding: '0.25rem 0.7rem', border: '1.5px solid rgba(255,225,124,0.5)',
              fontFamily: 'monospace', zIndex: 2,
            }}>● LIVE PREVIEW</div>
          </motion.div>

          {/* Pricing Box */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="nb-border nb-shadow-sm bg-charcoal text-white pricing-panel"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            <span style={{ backgroundColor: 'var(--sage)', color: 'var(--black)', padding: '0.2rem 0.6rem', width: 'fit-content', fontWeight: 800, border: '2px solid var(--black)', fontSize: '0.8rem' }}>
              {product.category}
            </span>
            <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', lineHeight: 1.1 }}>{product.name}</h1>
            <p style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--yellow)', lineHeight: 1 }}>
              {product.price === 0 ? 'FREE' : `₹${product.price.toLocaleString('en-IN')}`}
            </p>

            <button onClick={handleAddToCart}
              className="nb-button bg-yellow text-black nb-border nb-shadow-sm"
              style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', fontWeight: 900, borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <ShoppingCart size={20} /> Add to Cart
            </button>

            <button onClick={handleToggleWishlist}
              className="nb-button nb-border"
              style={{
                width: '100%', padding: '0.75rem', fontSize: '0.9rem', fontWeight: 800, borderRadius: '0.75rem',
                backgroundColor: wishlisted ? '#e53935' : 'transparent',
                color: wishlisted ? 'white' : 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                borderColor: wishlisted ? '#e53935' : 'rgba(255,255,255,0.3)',
              }}>
              <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
              {wishlisted ? 'Wishlisted' : 'Add to Wishlist'}
            </button>

            {/* Share */}
            <button onClick={handleShare}
              className="nb-button nb-border"
              style={{ width: '100%', padding: '0.6rem', fontSize: '0.85rem', fontWeight: 700, borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.2)', background: 'transparent' }}>
              <Share2 size={15} /> Share Product
            </button>
          </motion.div>

          {/* Specs Box */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="nb-border bg-sage"
            style={{ padding: '1.75rem' }}
          >
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', borderBottom: '2px solid var(--black)', paddingBottom: '0.5rem' }}>Specs</h3>
            <p style={{ marginBottom: '1rem', lineHeight: 1.6, fontSize: '0.9rem' }}>{product.description}</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {product.features.map((f, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>
                  <Check size={14} strokeWidth={3} /> {f}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

        {/* Testimonials */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>What People Say</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { quote: '"Absolutely massive component set. Saved me dozens of hours."', author: 'Alex D.', radii: { borderTopRightRadius: 'var(--radius-lg)', borderBottomLeftRadius: 'var(--radius-lg)' } },
              { quote: '"Nailed the hard shadows without any blur. Incredible attention to detail."', author: 'Sarah K.', radii: { borderTopLeftRadius: 'var(--radius-lg)', borderBottomRightRadius: 'var(--radius-lg)' } },
              { quote: '"Instant buy. The typography tracking alone makes this worth it."', author: 'Mike R.', radii: { borderTopRightRadius: 'var(--radius-lg)', borderBottomLeftRadius: 'var(--radius-lg)' } },
            ].map(t => (
              <div key={t.author} className="nb-border nb-shadow-sm bg-white" style={{ padding: '1.75rem', ...t.radii }}>
                <div style={{ display: 'flex', color: '#ffbc2e', marginBottom: '1rem' }}>
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p style={{ fontStyle: 'italic', marginBottom: '1rem', lineHeight: 1.6 }}>{t.quote}</p>
                <p style={{ fontWeight: 800 }}>— {t.author}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <RelatedProducts currentId={product.id} category={product.category} />

        {/* Reviews */}
        <ReviewsSection productId={product.id} />

      </section>

      {/* Recently Viewed */}
      <RecentlyViewed items={recentlyViewed} />
    </div>
  );
};

export default ProductDetail;
