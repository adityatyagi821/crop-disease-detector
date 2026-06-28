import React from 'react';

const stats = [
  { value: '38',    label: 'Disease classes',   icon: '🦠' },
  { value: '14',    label: 'Crop types',         icon: '🌾' },
  { value: '54K+',  label: 'Training images',    icon: '📸' },
  { value: '95%+',  label: 'Accuracy (demo)',    icon: '🎯' },
];

const steps = [
  { num: '1', title: 'Upload photo',     desc: 'Take a photo of the affected plant leaf or fruit and upload it.', icon: '📱' },
  { num: '2', title: 'AI analysis',      desc: 'EfficientNet deep learning model analyzes the image in seconds.', icon: '🧠' },
  { num: '3', title: 'Get diagnosis',    desc: 'See the disease, confidence score, and Grad-CAM heatmap.', icon: '🔬' },
  { num: '4', title: 'Treat your crop',  desc: 'Get organic and chemical treatment recommendations instantly.', icon: '💊' },
];

const HowItWorks = () => (
  <section id="how" style={{ padding: '4rem 1.5rem', maxWidth: '900px', margin: '0 auto' }}>

    {/* Stats */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '3.5rem' }}>
      {stats.map(s => (
        <div key={s.label} className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>{s.icon}</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--green-700)' }}>{s.value}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>{s.label}</div>
        </div>
      ))}
    </div>

    {/* Steps */}
    <h2 style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--gray-900)' }}>
      How it works
    </h2>
    <p style={{ textAlign: 'center', color: 'var(--gray-400)', marginBottom: '2rem', fontSize: '0.9rem' }}>
      Four simple steps to diagnose any plant disease
    </p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
      {steps.map(s => (
        <div key={s.num} className="card" style={{ padding: '1.25rem' }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'var(--green-600)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.75rem'
          }}>{s.num}</div>
          <div style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>{s.icon}</div>
          <h3 style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.4rem' }}>{s.title}</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', lineHeight: 1.5 }}>{s.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorks;
