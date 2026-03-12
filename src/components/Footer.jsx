import React from 'react';
import { Link } from 'react-router-dom';

const FooterLink = ({ href, children, isExternal = false }) => {
  const baseStyle = {
    color: '#888',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    fontSize: '0.875rem',
    cursor: 'pointer'
  };

  const handleMouseEnter = (e) => { e.target.style.color = 'var(--yellow)'; e.target.style.paddingLeft = '4px'; };
  const handleMouseLeave = (e) => { e.target.style.color = '#888'; e.target.style.paddingLeft = '0px'; };

  if (isExternal) {
    return (
      <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        style={baseStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <Link 
      to={href} 
      style={baseStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </Link>
  );
};

const Footer = () => {
  return (
    <footer className="bg-charcoal" style={{ 
      color: 'white', 
      padding: '4rem 2rem',
      borderTop: '2px solid var(--black)'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '2rem' 
      }}>
        {/* Col 1 */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <img 
              src="/ZeroBlur.png" 
              alt="ZeroBlur" 
              style={{ width: '32px', height: '32px', objectFit: 'contain' }} 
            />
            <h2 style={{ fontSize: '2rem' }}>ZEROBLUR.</h2>
          </div>
          <p style={{ color: 'var(--sage)', fontSize: '0.875rem' }}>High contrast. Stark shapes. Tactical interactions.</p>
        </div>
        
        {/* Col 2 */}
        <div>
          <h4 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Products</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
            <li><FooterLink href="/?filter=UI Kits">UI Kits</FooterLink></li>
            <li><FooterLink href="/?filter=Code Snippets">Code Snippets</FooterLink></li>
            <li><FooterLink href="/?filter=Templates">Templates</FooterLink></li>
            <li><FooterLink href="/?filter=Icons">Icons</FooterLink></li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h4 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Legal</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
            <li><FooterLink href="/privacy">Privacy Policy</FooterLink></li>
            <li><FooterLink href="/terms">Terms of Service</FooterLink></li>
            <li><FooterLink href="/license">License Agreement</FooterLink></li>
          </ul>
        </div>

        {/* Col 4 */}
        <div>
          <h4 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Socials</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
            <li><FooterLink href="https://github.com/anrix05" isExternal>GitHub</FooterLink></li>
            <li><FooterLink href="https://www.linkedin.com/in/abdur-rahman-vit/" isExternal>LinkedIn</FooterLink></li>
            <li><FooterLink href="https://anrix.me" isExternal>Portfolio</FooterLink></li>
          </ul>
        </div>
      </div>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '2rem auto 0', 
        paddingTop: '2.5rem', 
        borderTop: '1px solid #333',
        color: '#666',
        fontSize: '0.85rem',
        textAlign: 'center'
      }}>
        <p>© 2026 ZEROBLUR. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

