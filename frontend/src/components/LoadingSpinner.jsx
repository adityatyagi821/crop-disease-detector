import React from 'react';

const steps = [
  { icon: '📸', label: 'Processing image...' },
  { icon: '🧠', label: 'Running AI model...' },
  { icon: '🔬', label: 'Generating heatmap...' },
  { icon: '💊', label: 'Fetching treatment...' },
];

const LoadingSpinner = ({ step = 0 }) => (
  <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
    <div style={{
      width: 56, height: 56, border: '4px solid var(--green-100)',
      borderTopColor: 'var(--green-600)', borderRadius: '50%',
      animation: 'spin 0.8s linear infinite', margin: '0 auto 1.25rem',
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

    <p style={{ fontWeight: 600, color: 'var(--gray-700)', marginBottom: '1rem' }}>
      Analyzing your plant...
    </p>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
      {steps.map((s, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          opacity: i <= step ? 1 : 0.3, transition: 'opacity 0.4s',
          fontSize: '0.85rem',
          color: i <= step ? 'var(--green-700)' : 'var(--gray-400)',
        }}>
          <span>{s.icon}</span>
          <span>{s.label}</span>
          {i < step && <span style={{ color: 'var(--green-500)' }}>✓</span>}
        </div>
      ))}
    </div>
  </div>
);

export default LoadingSpinner;
