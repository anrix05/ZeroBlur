import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: 4200, suffix: '+', label: 'Assets Sold' },
  { value: 98, suffix: '%', label: 'Satisfaction' },
  { value: 300, suffix: '+', label: 'Creators' },
  { value: 6, suffix: 'k+', label: 'Downloads' },
];

const useCountUp = (target, duration = 1500, start = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out quad
      const ease = 1 - (1 - progress) * (1 - progress);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
};

const StatItem = ({ value, suffix, label, delay, inView }) => {
  const count = useCountUp(value, 1400, inView);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.4, type: 'spring', stiffness: 180 }}
      style={{ textAlign: 'center' }}
    >
      <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-0.05em', lineHeight: 1 }}>
        {count}{suffix}
      </div>
      <div style={{ fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.6, marginTop: '0.25rem' }}>
        {label}
      </div>
    </motion.div>
  );
};

const StatsTicker = () => {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="bg-yellow nb-border"
      style={{
        borderLeft: 'none',
        borderRight: 'none',
        padding: '3rem 2rem',
        borderTop: '2px solid var(--black)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '2rem',
          alignItems: 'center',
        }}
      >
        {stats.map((s, i) => (
          <StatItem key={s.label} {...s} delay={i * 0.1} inView={inView} />
        ))}
      </div>
    </section>
  );
};

export default StatsTicker;
