import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navigation = () => {
  const { cartCount, toggleCart } = useCart();
  const { wishlistItems, setIsWishlistOpen } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavFilter = (category) => {
    setMobileOpen(false);
    // Navigate to home, passing category as state; Home reads it
    navigate('/', { state: { filterCategory: category } });
    setTimeout(() => {
      document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const NAV_ITEMS = [
    { label: 'Store', category: 'All' },
    { label: 'UI Kits', category: 'UI Kits' },
    { label: 'Snippets', category: 'Code Snippets' },
    { label: 'Templates', category: 'Templates' },
  ];

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, width: '100%',
        backgroundColor: 'var(--yellow)',
        borderBottom: '2px solid var(--black)',
        zIndex: 50, display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        padding: '0 clamp(1rem, 3vw, 2rem)', height: '72px',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img 
            src="/ZeroBlur.png" 
            alt="ZeroBlur" 
            style={{ width: '28px', height: '28px', objectFit: 'contain' }} 
          />
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.25rem', letterSpacing: '-0.05em' }}>
            ZEROBLUR.
          </span>
        </Link>

        {/* Desktop nav — real filter buttons */}
        <div className="nav-desktop-links" style={{ display: 'flex', gap: '0.25rem' }}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.label}
              onClick={() => handleNavFilter(item.category)}
              className="nb-button"
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem',
                letterSpacing: '-0.02em', padding: '0.4rem 0.75rem',
                borderRadius: '4px', transition: 'var(--transition-snappy)',
              }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {/* Wishlist */}
          <button
            onClick={() => setIsWishlistOpen(true)}
            className="nb-button bg-white text-black nb-border nb-shadow-sm"
            style={{ padding: '0.5rem 0.6rem', display: 'flex', gap: '0.3rem', alignItems: 'center', borderRadius: '4px' }}
            title="Wishlist"
          >
            <Heart size={18} strokeWidth={2.5} />
            {wishlistItems.length > 0 && (
              <span style={{ fontWeight: 900, minWidth: '1ch', fontSize: '0.85rem' }}>{wishlistItems.length}</span>
            )}
          </button>

          {/* Cart */}
          <button
            onClick={toggleCart}
            className="nb-button bg-charcoal text-white nb-border nb-shadow-sm"
            style={{ padding: '0.5rem 0.75rem', display: 'flex', gap: '0.4rem', alignItems: 'center', borderRadius: '4px' }}
            id="cart-button"
          >
            <ShoppingCart size={18} strokeWidth={2.5} />
            <span style={{ fontWeight: 900, minWidth: '1ch', fontSize: '0.85rem' }}>{cartCount}</span>
          </button>

          {/* Hamburger */}
          <button
            className="nav-hamburger nb-button bg-white text-black nb-border nb-shadow-sm"
            style={{ padding: '0.5rem', display: 'none', borderRadius: '4px' }}
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="bg-yellow nb-border" style={{
          position: 'fixed', top: '72px', left: 0, right: 0, zIndex: 49,
          borderTop: 'none', padding: '1.5rem 2rem',
          display: 'flex', flexDirection: 'column', gap: '0.75rem',
          boxShadow: '0 8px 0 0 var(--black)',
        }}>
          {NAV_ITEMS.map(item => (
            <button key={item.label}
              onClick={() => handleNavFilter(item.category)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.5rem', textAlign: 'left', padding: '0.25rem 0' }}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

export default Navigation;
