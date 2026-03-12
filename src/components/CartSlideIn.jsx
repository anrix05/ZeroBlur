import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { X, ShoppingBag, CheckCircle, Download, Tag, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VALID_CODES = {
  'BRUTAL10': 0.10,
  'ZEROBLUR': 0.15,
  'LAUNCH50': 0.50,
};

// ── Confetti burst ────────────────────────────────────────────────────────────
const COLORS = ['#ffe17c', '#171e19', '#b7c6c2', '#ff6b35', '#ffffff'];
const Confetti = () => {
  const pieces = Array.from({ length: 32 }, (_, i) => ({
    id: i,
    x: Math.random() * 400 - 200,
    y: -(Math.random() * 300 + 100),
    rotate: Math.random() * 720 - 360,
    scale: Math.random() * 0.6 + 0.4,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    delay: Math.random() * 0.3,
    shape: Math.random() > 0.5 ? 'rect' : 'circle',
  }));

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 5 }}>
      {pieces.map(p => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: p.scale }}
          animate={{ x: p.x, y: p.y, opacity: 0, rotate: p.rotate, scale: p.scale * 0.5 }}
          transition={{ duration: 1.4, delay: p.delay, ease: 'easeOut' }}
          style={{
            position: 'absolute', top: '50%', left: '50%',
            width: p.shape === 'rect' ? '10px' : '8px',
            height: p.shape === 'rect' ? '6px' : '8px',
            borderRadius: p.shape === 'circle' ? '50%' : '1px',
            backgroundColor: p.color,
            border: '1px solid rgba(0,0,0,0.3)',
          }}
        />
      ))}
    </div>
  );
};

// ── Step indicator ────────────────────────────────────────────────────────────
const StepDots = ({ step }) => (
  <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center', padding: '0.75rem 0' }}>
    {[1, 2, 3].map(s => (
      <div key={s} style={{
        width: s === step ? '24px' : '8px', height: '8px',
        borderRadius: s === step ? '4px' : '50%',
        backgroundColor: s <= step ? 'var(--black)' : '#ddd',
        transition: 'all 0.25s ease',
      }} />
    ))}
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
const CartSlideIn = () => {
  const { isCartOpen, closeCart, cartItems, cartTotal, removeFromCart } = useCart();
  const [step, setStep] = useState(1); // 1=cart, 2=email, 3=success
  const [orderId] = useState(() => '#ZB-' + Math.floor(100000 + Math.random() * 900000));
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [emailError, setEmailError] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);

  const discount = appliedCode ? VALID_CODES[appliedCode] : 0;
  const numericTotal = cartTotal;
  const discountAmount = numericTotal * discount;
  const finalTotal = numericTotal - discountAmount;

  const handleApplyCode = () => {
    const code = promoInput.trim().toUpperCase();
    if (VALID_CODES[code]) {
      setAppliedCode(code);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try BRUTAL10');
      setTimeout(() => setPromoError(''), 3000);
    }
  };

  const handleClose = () => {
    closeCart();
    setTimeout(() => { setStep(1); setShowConfetti(false); }, 400);
  };

  const handleEmailSubmit = () => {
    if (!name.trim()) { setEmailError('Please enter your name.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailError('Please enter a valid email.'); return; }
    setEmailError('');
    setStep(3);
    setTimeout(() => setShowConfetti(true), 100);
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div onClick={handleClose} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 90 }} />
      <div className="nb-border bg-white panel-slide-in" style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '420px', zIndex: 100, boxShadow: '-8px 0 0 0 var(--black)', display: 'flex', flexDirection: 'column' }}>

        {/* Header */}
        <div style={{ padding: '1.25rem 2rem', borderBottom: '2px solid var(--black)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShoppingBag size={20} />
              {step === 1 && 'Your Cart'}
              {step === 2 && 'Checkout'}
              {step === 3 && 'Order Confirmed!'}
            </h2>
            <StepDots step={step} />
          </div>
          <button onClick={handleClose} className="nb-button bg-charcoal text-white nb-border nb-shadow-sm" style={{ padding: '0.4rem 0.6rem', borderRadius: '0.5rem' }}>
            <X size={18} />
          </button>
        </div>

        <AnimatePresence mode="wait">

          {/* ── STEP 1: Cart ── */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, overflow: 'hidden' }}>
              <div style={{ flexGrow: 1, padding: '1.5rem 2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {cartItems.length === 0 ? (
                  <div style={{ textAlign: 'center', paddingTop: '4rem', color: '#888' }}>
                    <ShoppingBag size={48} strokeWidth={1} style={{ marginBottom: '1rem', opacity: 0.3 }} />
                    <p style={{ fontWeight: 700 }}>Your cart is empty.</p>
                    <p style={{ fontSize: '0.875rem' }}>Go find something brutalist.</p>
                  </div>
                ) : cartItems.map((item, i) => (
                  <motion.div key={`${item.id}-${i}`} layout exit={{ opacity: 0, x: 20 }}
                    className="nb-border" style={{ padding: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    {item.image && <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', border: '2px solid var(--black)', flexShrink: 0 }} />}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ fontWeight: 800, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</h4>
                      <p style={{ fontSize: '0.75rem', color: '#888' }}>{item.category}</p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem' }}>
                      <span style={{ fontWeight: 900 }}>{item.price === 0 ? 'FREE' : `₹${item.price.toLocaleString('en-IN')}`}</span>
                      <button onClick={() => removeFromCart(item.id)} style={{ fontSize: '0.7rem', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-heading)', color: '#888' }}>Remove</button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {cartItems.length > 0 && (
                <div style={{ borderTop: '2px solid var(--black)' }}>
                  {/* Promo Code */}
                  <div style={{ padding: '1rem 2rem', borderBottom: '2px dashed var(--black)' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <div className="nb-border" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 0.75rem' }}>
                        <Tag size={14} color="#888" />
                        <input
                          value={promoInput} onChange={e => setPromoInput(e.target.value.toUpperCase())}
                          onKeyDown={e => e.key === 'Enter' && handleApplyCode()}
                          placeholder={appliedCode ? `${appliedCode} applied ✓` : 'Promo code...'}
                          disabled={!!appliedCode}
                          style={{ border: 'none', outline: 'none', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.85rem', background: 'transparent', width: '100%', color: appliedCode ? 'green' : 'inherit' }}
                        />
                      </div>
                      {appliedCode ? (
                        <button onClick={() => setAppliedCode(null)} className="nb-button nb-border bg-white" style={{ padding: '0.5rem 0.75rem', fontSize: '0.75rem', borderRadius: '6px' }}>Remove</button>
                      ) : (
                        <button onClick={handleApplyCode} className="nb-button bg-charcoal text-white nb-border nb-shadow-sm" style={{ padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: 800, fontSize: '0.85rem' }}>Apply</button>
                      )}
                    </div>
                    {promoError && <p style={{ color: '#e53935', fontSize: '0.75rem', marginTop: '0.4rem', fontWeight: 700 }}>{promoError}</p>}
                    {appliedCode && <p style={{ color: 'green', fontSize: '0.75rem', marginTop: '0.4rem', fontWeight: 700 }}>✓ {Math.round(VALID_CODES[appliedCode] * 100)}% off applied!</p>}
                  </div>

                  {/* Totals */}
                  <div style={{ padding: '1.25rem 2rem', backgroundColor: 'var(--yellow)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', fontSize: '0.9rem' }}>
                      <span>Subtotal:</span>
                      <span style={{ textDecoration: appliedCode ? 'line-through' : 'none', color: appliedCode ? '#888' : 'inherit' }}>₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                    {appliedCode && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', fontSize: '0.9rem', color: 'green', fontWeight: 700 }}>
                        <span>Discount ({Math.round(discount * 100)}%):</span>
                        <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '1.25rem', borderTop: '2px solid var(--black)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                      <span>Total:</span>
                      <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <button
                      onClick={() => setStep(2)}
                      className="nb-button bg-charcoal text-white nb-border nb-shadow-sm"
                      style={{ width: '100%', padding: '1rem', fontSize: '1rem', borderRadius: '0.75rem', marginTop: '1rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                      Continue to Checkout <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ── STEP 2: Email ── */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
              style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, overflow: 'hidden' }}>

              <div style={{ flexGrow: 1, padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', overflowY: 'auto' }}>
                <div className="nb-border bg-yellow" style={{ padding: '1rem 1.25rem' }}>
                  <p style={{ fontWeight: 800, fontSize: '0.9rem' }}>Order Summary</p>
                  <p style={{ fontSize: '0.85rem', color: '#444', marginTop: '0.25rem' }}>{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} · Total: <strong>₹{finalTotal.toLocaleString('en-IN')}</strong></p>
                  {appliedCode && <p style={{ fontSize: '0.75rem', color: 'green', fontWeight: 700 }}>✓ {appliedCode} applied</p>}
                </div>

                <div>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: '1.2rem', marginBottom: '0.25rem' }}>Where should we send your files?</p>
                  <p style={{ fontSize: '0.8rem', color: '#888' }}>Portfolio demo — no real payment processed.</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div>
                    <label style={{ fontWeight: 700, fontSize: '0.85rem', display: 'block', marginBottom: '0.35rem' }}>Full Name</label>
                    <input
                      value={name} onChange={e => setName(e.target.value)}
                      placeholder="Your name"
                      className="nb-border"
                      style={{ width: '100%', padding: '0.75rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontWeight: 700, fontSize: '0.85rem', display: 'block', marginBottom: '0.35rem' }}>Email Address</label>
                    <div className="nb-border" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem' }}>
                      <Mail size={16} color="#888" />
                      <input
                        value={email} onChange={e => setEmail(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleEmailSubmit()}
                        placeholder="you@example.com"
                        type="email"
                        style={{ border: 'none', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '0.95rem', width: '100%', background: 'transparent' }}
                      />
                    </div>
                  </div>
                  {emailError && <p style={{ color: '#e53935', fontSize: '0.8rem', fontWeight: 700 }}>{emailError}</p>}
                </div>

                <p style={{ fontSize: '0.75rem', color: '#aaa', lineHeight: 1.5 }}>
                  By completing, you agree to our Terms of Service.<br />
                  Download links sent instantly to your email.
                </p>
              </div>

              <div style={{ borderTop: '2px solid var(--black)', padding: '1.25rem 2rem', display: 'flex', gap: '0.75rem' }}>
                <button onClick={() => setStep(1)} className="nb-button nb-border bg-white" style={{ padding: '0.85rem 1rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700 }}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button onClick={handleEmailSubmit} className="nb-button bg-charcoal text-white nb-border nb-shadow-sm" style={{ flex: 1, padding: '0.85rem', fontSize: '1rem', borderRadius: '0.75rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  Place Order <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* ── STEP 3: Success + Confetti ── */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center', gap: '1.25rem', position: 'relative', overflow: 'hidden' }}>

              {showConfetti && <Confetti />}

              <motion.div initial={{ scale: 0, rotate: -15 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.1 }}>
                <CheckCircle size={72} strokeWidth={1.5} color="var(--charcoal)" />
              </motion.div>

              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
                className="nb-border nb-shadow-sm bg-yellow" style={{ padding: '1.5rem 2rem', width: '100%' }}>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Order Confirmed!</h3>
                <p style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>{orderId}</p>
                <p style={{ fontSize: '0.85rem', color: '#555' }}>Sent to <strong>{email}</strong></p>
                {appliedCode && <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: '#333' }}>✓ {appliedCode} saved you ₹{discountAmount.toLocaleString('en-IN')}</p>}
              </motion.div>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                style={{ color: '#666', lineHeight: 1.6, fontSize: '0.9rem' }}>
                Your download links are on their way.<br />Build something brutal, {name || 'creator'}.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                className="nb-button bg-charcoal text-white nb-border nb-shadow-sm"
                style={{ padding: '0.85rem 2rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800 }}
                onClick={handleClose}>
                <Download size={18} /> Download Files
              </motion.button>

              <span style={{ fontSize: '0.7rem', color: '#ccc' }}>Portfolio demo — no real purchase.</span>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </>
  );
};

export default CartSlideIn;
