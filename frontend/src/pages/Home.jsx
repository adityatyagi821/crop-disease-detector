import React, { useState, useEffect } from 'react';
import UploadZone from '../components/UploadZone';
import ResultCard from '../components/ResultCard';
import LoadingSpinner from '../components/LoadingSpinner';
import HowItWorks from '../components/HowItWorks';
import { useImageUpload } from '../hooks/useImageUpload';

const Home = () => {
  const { image, result, loading, error, onDrop, analyze, reset } = useImageUpload();
  const [loadStep, setLoadStep] = useState(0);

  // Simulate step progress while loading
  useEffect(() => {
    if (!loading) { setLoadStep(0); return; }
    const intervals = [600, 1800, 3000];
    const timers = intervals.map((ms, i) =>
      setTimeout(() => setLoadStep(i + 1), ms)
    );
    return () => timers.forEach(clearTimeout);
  }, [loading]);

  return (
    <>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #bbf7d0 100%)',
        padding: '3.5rem 1.5rem 2rem',
        textAlign: 'center',
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--green-100)', color: 'var(--green-700)', borderRadius: '9999px', padding: '0.3rem 1rem', fontSize: '0.8rem', fontWeight: 600, marginBottom: '1rem' }}>
          🤖 Powered by EfficientNet AI · 38 disease classes
        </div>
        <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', fontWeight: 800, color: 'var(--gray-900)', lineHeight: 1.2, marginBottom: '0.75rem' }}>
          Detect Plant Diseases<br />
          <span style={{ color: 'var(--green-600)' }}>Instantly with AI</span>
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--gray-600)', maxWidth: '520px', margin: '0 auto 0.5rem' }}>
          Upload a photo of your crop — get disease diagnosis, AI heatmap, and treatment plan in seconds.
        </p>
        <p style={{ fontSize: '0.85rem', color: 'var(--green-700)', fontWeight: 500 }}>
          🌾 Kisan ki madad ke liye · Supports 14 crops
        </p>
      </section>

      {/* Main upload card */}
      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: result ? '1fr 1fr' : '1fr',
          gap: '1.5rem',
          alignItems: 'start',
        }}>
          {/* Left: upload + actions */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 600 }}>📤 Upload Plant Photo</h2>
              {image && (
                <button className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.3rem 0.75rem' }} onClick={reset}>
                  ✕ Clear
                </button>
              )}
            </div>

            <UploadZone onDrop={onDrop} image={image} loading={loading} />

            {loading && <LoadingSpinner step={loadStep} />}

            {error && (
              <div style={{
                marginTop: '1rem', padding: '0.75rem 1rem',
                background: 'var(--red-50)', border: '1px solid var(--red-100)',
                borderRadius: 'var(--radius)', color: 'var(--red-600)', fontSize: '0.875rem'
              }}>
                ⚠️ {error}
              </div>
            )}

            {image && !loading && (
              <button
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '1rem', justifyContent: 'center', fontSize: '1rem', padding: '0.75rem' }}
                onClick={analyze}
              >
                🔬 Analyze Disease
              </button>
            )}

            {!image && (
              <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--green-50)', borderRadius: 'var(--radius)', fontSize: '0.8rem', color: 'var(--green-700)' }}>
                💡 <strong>Tip:</strong> Use a clear, well-lit photo of the affected leaf or fruit for best results.
              </div>
            )}
          </div>

          {/* Right: results */}
          {result && !loading && (
            <div>
              <ResultCard result={result} />
            </div>
          )}
        </div>
      </main>

      <HowItWorks />
    </>
  );
};

export default Home;
