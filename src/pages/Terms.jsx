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

const Terms = () => {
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
          <div style={{ backgroundColor: '#ff6b35', color: 'white', border: '2px solid var(--black)', padding: '1.5rem', marginBottom: '3rem', transform: 'rotate(0.5deg)' }}>
            <h1 style={{ fontSize: '3rem', margin: 0, lineHeight: 1 }}>Terms of Service</h1>
            <p style={{ marginTop: '0.5rem', fontWeight: 800, fontSize: '0.9rem' }}>Last updated: March 2026</p>
          </div>

          <Section title="1. Acceptance of Terms">
            <p>By accessing ZeroBlur, you agree to be bound by these Terms of Service. If you don't like bold borders and heavy shadows, this might not be the place for you.</p>
          </Section>

          <Section title="2. Digital Products">
            <p>All sales of digital assets (UI Kits, Code Snippets, Templates) are final. Due to the nature of digital goods, we cannot offer refunds once the files have been delivered/downloaded.</p>
          </Section>

          <Section title="3. Pricing & Payments">
            <p>All prices are listed in Indian Rupees (₹). We reserve the right to change prices at any time. Payments are processed securely; we never see your banking details.</p>
          </Section>

          <Section title="4. Account Responsibility">
            <p>You are responsible for maintaining the confidentiality of your account and for all activities that occur under your email.</p>
          </Section>

          <Section title="5. Prohibited Use">
            <p>Don't try to hack us, crawl us aggressively, or misrepresent our assets. Respect the craft.</p>
          </Section>

          <div style={{ borderTop: '2px dashed #ddd', paddingTop: '2rem', marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem', color: '#888' }}>
            <p>Questions? Contact us at support@zeroblur.dev</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;
