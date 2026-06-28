import React, { useState } from 'react';

const severityConfig = {
  none:    { badge: 'badge-green', label: 'Healthy',  icon: '✅' },
  low:     { badge: 'badge-green', label: 'Low',       icon: '🟡' },
  medium:  { badge: 'badge-amber', label: 'Medium',    icon: '🟠' },
  high:    { badge: 'badge-red',   label: 'High',      icon: '🔴' },
  unknown: { badge: 'badge-gray',  label: 'Unknown',   icon: '❓' },
};

const ResultCard = ({ result }) => {
  const [showHeatmap, setShowHeatmap] = useState(false);
  if (!result?.data) return null;

  const { predicted_class, confidence, top_predictions, heatmap_image, treatment, mode } = result.data;
  const sev    = severityConfig[treatment.severity] || severityConfig.unknown;
  const isHealthy = treatment.severity === 'none';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* Mode banner */}
      {mode === 'demo' && (
        <div style={{
          background: 'var(--amber-50)', border: '1px solid var(--amber-100)',
          borderRadius: 'var(--radius)', padding: '0.6rem 1rem',
          fontSize: '0.8rem', color: 'var(--amber-600)', display: 'flex', gap: '6px'
        }}>
          ⚡ <strong>Demo mode</strong> — Add a trained model file for real AI predictions.
        </div>
      )}

      {/* Main result */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Detected</p>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--gray-900)' }}>
              {treatment.disease_name}
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginTop: '2px', fontFamily: 'monospace' }}>
              {predicted_class.replace(/___/g, ' › ')}
            </p>
          </div>
          <span className={`badge ${sev.badge}`}>
            {sev.icon} {sev.label}
          </span>
        </div>

        {/* Confidence bar */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Confidence</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--green-700)' }}>
              {(confidence * 100).toFixed(1)}%
            </span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${confidence * 100}%` }} />
          </div>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', lineHeight: 1.6 }}>
          {treatment.description}
        </p>

        {/* Hindi description */}
        <div style={{
          marginTop: '0.75rem', padding: '0.6rem 0.9rem',
          background: 'var(--green-50)', borderRadius: 'var(--radius)',
          fontSize: '0.85rem', color: 'var(--green-800)', borderLeft: '3px solid var(--green-500)'
        }}>
          🇮🇳 <strong>Hindi:</strong> {treatment.hindi}
        </div>
      </div>

      {/* Grad-CAM heatmap */}
      {heatmap_image && (
        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>🔬 Disease Heatmap</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)' }}>AI attention map — orange/red = disease focus area</p>
            </div>
            <button
              className="btn btn-secondary"
              style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
              onClick={() => setShowHeatmap(v => !v)}
            >
              {showHeatmap ? 'Hide' : 'Show'} Heatmap
            </button>
          </div>
          {showHeatmap && (
            <img
              src={`data:image/png;base64,${heatmap_image}`}
              alt="Grad-CAM disease heatmap"
              style={{ width: '100%', borderRadius: 'var(--radius-lg)', maxHeight: '280px', objectFit: 'cover' }}
            />
          )}
        </div>
      )}

      {/* Treatment section */}
      {!isHealthy && (
        <div className="card" style={{ padding: '1.25rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '1rem' }}>💊 Treatment Plan</h3>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            <TreatmentBlock icon="🌿" title="Organic Remedy" text={treatment.organic_remedy} color="var(--green-50)" border="var(--green-200)" />
            <TreatmentBlock icon="🧪" title="Chemical Treatment" text={treatment.chemical_treatment} color="var(--amber-50)" border="var(--amber-100)" />
            <TreatmentBlock icon="🛡️" title="Prevention" text={treatment.prevention} color="var(--gray-50)" border="var(--gray-200)" />
          </div>
        </div>
      )}

      {/* Top predictions */}
      {top_predictions?.length > 1 && (
        <div className="card" style={{ padding: '1.25rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.75rem' }}>📊 Other Possibilities</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {top_predictions.slice(1).map((p, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--gray-600)' }}>
                  {p.class.replace(/___/g, ' › ').replace(/_/g, ' ')}
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--gray-400)' }}>
                  {(p.confidence * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const TreatmentBlock = ({ icon, title, text, color, border }) => (
  <div style={{
    padding: '0.75rem 1rem', borderRadius: 'var(--radius)',
    background: color, border: `1px solid ${border}`
  }}>
    <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '4px' }}>
      {icon} {title}
    </p>
    <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', lineHeight: 1.5 }}>{text}</p>
  </div>
);

export default ResultCard;
