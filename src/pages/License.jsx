import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ title, children }) => (
  <div style={{ marginBottom: '2.5rem' }}>
    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '2px solid var(--black)', display: 'inline-block', paddingBottom: '4px' }}>
      {title}
    </h3>
    <div style={{ lineHeight: 1.7, color: '#333' }}>{children}</div>
  </div>
);

const License = () => {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '100px', backgroundColor: '#fcfaf2' }}>
      <div style={{ maxWidth: '850px', margin: '0 auto', padding: '0 2rem' }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            backgroundColor: 'white', 
            border: '3px solid var(--black)', 
            boxShadow: '10px 10px 0 0 var(--black)',
            padding: '3rem',
            marginBottom: '4rem'
          }}
        >
          <div style={{ backgroundColor: 'var(--sage)', color: 'var(--black)', border: '2px solid var(--black)', padding: '1.5rem', marginBottom: '3rem', transform: 'rotate(-0.8deg)' }}>
            <h1 style={{ fontSize: '3rem', margin: 0, lineHeight: 1 }}>License Agreement</h1>
            <p style={{ marginTop: '0.5rem', fontWeight: 800, fontSize: '0.9rem' }}>Version 1.2 — Commercial Use</p>
          </div>

          <Section title="1. The License">
            <p>When you purchase or download a "Free" asset from ZeroBlur, we grant you a non-exclusive, worldwide, perpetual license to use the item in your personal and commercial projects.</p>
          </Section>

          <Section title="2. Permitted Use">
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>Use in unlimited personal and commercial projects.</li>
              <li>Modify the assets to fit your specific design needs.</li>
              <li>Use in websites, apps, presentations, and social media.</li>
            </ul>
          </Section>

          <Section title="3. Strictly Prohibited">
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>Redistributing or reselling the assets as standalone files.</li>
              <li>Including the assets in a rival "UI Kit" or "Template" marketplace.</li>
              <li>Claiming authorship of the original assets.</li>
            </ul>
          </Section>

          <Section title="4. No Attribution Required">
            <p>You don't have to credit ZeroBlur, but we always appreciate a shoutout if the assets helped you ship something cool!</p>
          </Section>

          <div style={{ borderTop: '2px dashed #ddd', paddingTop: '2rem', marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem', color: '#888' }}>
            <p>Build boldly. Build brutally.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default License;
