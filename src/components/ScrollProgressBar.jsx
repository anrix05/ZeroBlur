import React, { useEffect, useState } from 'react';

const ScrollProgressBar = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: `${progress}%`,
      height: '3px',
      backgroundColor: 'var(--black)',
      zIndex: 200,
      transition: 'width 0.05s linear',
      backgroundImage: 'repeating-linear-gradient(90deg, var(--yellow) 0px, var(--yellow) 8px, var(--black) 8px, var(--black) 10px)',
    }} />
  );
};

export default ScrollProgressBar;
