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

const Privacy = () => {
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
          <div style={{ backgroundColor: 'var(--yellow)', border: '2px solid var(--black)', padding: '1.5rem', marginBottom: '3rem', transform: 'rotate(-0.5deg)' }}>
            <h1 style={{ fontSize: '3rem', margin: 0, lineHeight: 1 }}>Privacy Policy</h1>
            <p style={{ marginTop: '0.5rem', fontWeight: 800, fontSize: '0.9rem' }}>Last updated: March 2026</p>
          </div>

          <Section title="1. Introduction">
            <p>Welcome to ZeroBlur. We respect your privacy and are committed to protecting your personal data. This policy explains how we handle your information when you visit our site or purchase digital assets.</p>
          </Section>

          <Section title="2. Information We Collect">
            <p>We collect minimal information to provide you with the best experience:</p>
            <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li><strong>Contact Info:</strong> Name and email address when you make a purchase or sign up.</li>
              <li><strong>Usage Data:</strong> How you interact with our site (via anonymized analytics).</li>
              <li><strong>Billing:</strong> We do not store credit card info; all payments are handled by our secure payment partners.</li>
            </ul>
          </Section>

          <Section title="3. How We Use It">
            <p>Your data helps us fulfill your orders, send you download links, and improve our brutalist design offerings. We never sell your data to third parties.</p>
          </Section>

          <Section title="4. Cookies">
            <p>We use essential cookies to remember your cart and preferences. No invasive tracking stuff.</p>
          </Section>

          <Section title="5. Your Rights">
            <p>You can request to see your data, update it, or have it deleted at any time. Just reach out to us at privacy@zeroblur.dev.</p>
          </Section>

          <div style={{ borderTop: '2px dashed #ddd', paddingTop: '2rem', marginTop: '2rem', textAlign: 'center', fontSize: '0.9rem', color: '#888' }}>
            <p>By using ZeroBlur, you agree to this policy. Stay brutal.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Privacy;
