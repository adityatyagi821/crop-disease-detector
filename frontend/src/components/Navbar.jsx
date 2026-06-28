import React from 'react';

const Navbar = () => (
  <nav style={{
    background: 'white',
    borderBottom: '1px solid var(--gray-200)',
    padding: '0 1.5rem',
    height: '64px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: 'var(--shadow-sm)',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
      <span style={{ fontSize: '1.6rem' }}>🌿</span>
      <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--green-700)' }}>
        CropAI
      </span>
      <span style={{
        fontSize: '0.7rem', background: 'var(--green-100)', color: 'var(--green-700)',
        padding: '2px 8px', borderRadius: '9999px', fontWeight: 600
      }}>
        Beta
      </span>
    </div>
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
      <a href="#how" style={{ color: 'var(--gray-600)', fontSize: '0.875rem', textDecoration: 'none', fontWeight: 500 }}>How it works</a>
      <a href="#about" style={{ color: 'var(--gray-600)', fontSize: '0.875rem', textDecoration: 'none', fontWeight: 500 }}>About</a>
      <span style={{
        background: 'var(--green-600)', color: 'white',
        padding: '0.4rem 1rem', borderRadius: 'var(--radius)',
        fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer'
      }}>
        Try Now ↓
      </span>
    </div>
  </nav>
);

export default Navbar;
