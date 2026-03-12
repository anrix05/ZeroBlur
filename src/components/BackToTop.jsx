import React, { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="back-to-top-btn nb-button nb-border nb-shadow-sm bg-charcoal text-white"
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: '2rem',
        width: '48px',
        height: '48px',
        zIndex: 150,
        borderRadius: '0.75rem',
        padding: 0,
        animation: 'toastIn 0.2s cubic-bezier(0.4, 0, 0.2, 1) both',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      title="Back to top"
    >
      <ChevronUp size={22} strokeWidth={3} />
    </button>
  );
};

export default BackToTop;
