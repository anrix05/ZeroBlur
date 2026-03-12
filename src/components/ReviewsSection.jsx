import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const REVIEWS_KEY = 'zeroblur_reviews';

const getReviews = (productId) => {
  try {
    const all = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || {};
    return all[productId] || [];
  } catch { return []; }
};

const saveReview = (productId, review) => {
  try {
    const all = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || {};
    const productReviews = all[productId] || [];
    const updated = { ...all, [productId]: [review, ...productReviews] };
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
  } catch {}
};

const StarPicker = ({ value, onChange }) => (
  <div style={{ display: 'flex', gap: '0.25rem' }}>
    {[1, 2, 3, 4, 5].map(n => (
      <button
        key={n}
        type="button"
        onClick={() => onChange(n)}
        style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: '0.1rem',
          color: n <= value ? '#ffbc2e' : '#ccc',
          transition: 'color 0.1s',
          fontSize: '1.5rem', lineHeight: 1,
        }}
      >
        ★
      </button>
    ))}
  </div>
);

const ReviewsSection = ({ productId }) => {
  const [reviews, setReviews] = useState(() => getReviews(productId));
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    border: '2px solid var(--black)',
    outline: 'none',
    backgroundColor: 'var(--white)',
    fontWeight: 500,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    const review = {
      id: Date.now(),
      name: name.trim(),
      comment: comment.trim(),
      rating,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    saveReview(productId, review);
    setReviews(getReviews(productId));
    setName(''); setComment(''); setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div style={{ marginTop: '4rem' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Leave a Review</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '3rem' }}>
        <div className="nb-border nb-shadow-sm bg-yellow" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Rating</label>
            <StarPicker value={rating} onChange={setRating} />
          </div>

          <div>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Name</label>
            <input
              value={name} onChange={e => setName(e.target.value)}
              placeholder="John Doe" maxLength={50} required
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ fontWeight: 800, display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Your Review</label>
            <textarea
              value={comment} onChange={e => setComment(e.target.value)}
              placeholder="Tell us what you think..." maxLength={300} required rows={3}
              style={{ ...inputStyle, resize: 'vertical', minHeight: '90px' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button
              type="submit"
              className="nb-button bg-charcoal text-white nb-border nb-shadow-sm"
              style={{ padding: '0.75rem 2rem', borderRadius: '0.75rem', fontWeight: 800 }}
            >
              Submit Review →
            </button>
            {submitted && (
              <span style={{ fontWeight: 800, color: 'green' }}>✓ Review posted!</span>
            )}
          </div>
        </div>
      </form>

      {/* Existing Reviews */}
      {reviews.length > 0 && (
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Community Reviews ({reviews.length})</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <AnimatePresence>
              {reviews.map(r => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="nb-border bg-white nb-shadow-sm"
                  style={{ padding: '1.5rem', borderTopRightRadius: 'var(--radius-lg)', borderBottomLeftRadius: 'var(--radius-lg)' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <p style={{ fontWeight: 900, fontSize: '1rem' }}>{r.name}</p>
                      <div style={{ display: 'flex', color: '#ffbc2e', marginTop: '0.2rem' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={13} fill={i < r.rating ? 'currentColor' : 'none'} />
                        ))}
                      </div>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#aaa', fontWeight: 500 }}>{r.date}</span>
                  </div>
                  <p style={{ lineHeight: 1.6, fontSize: '0.9rem', color: '#444' }}>{r.comment}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;
