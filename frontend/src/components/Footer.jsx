import React from 'react';

const Footer = () => (
  <footer id="about" style={{
    borderTop: '1px solid var(--gray-200)',
    padding: '2rem 1.5rem',
    textAlign: 'center',
    background: 'white',
    color: 'var(--gray-400)',
    fontSize: '0.85rem'
  }}>
    <div style={{ marginBottom: '0.5rem' }}>
      <span style={{ fontSize: '1.2rem' }}>🌿</span>{' '}
      <strong style={{ color: 'var(--green-700)' }}>CropAI</strong> — Final Year Project
    </div>
    <p>Built with React · FastAPI · EfficientNet · PlantVillage Dataset</p>
    <p style={{ marginTop: '0.4rem', fontSize: '0.75rem' }}>
      CSE Final Year Project · Not for commercial use
    </p>
  </footer>
);

export default Footer;
