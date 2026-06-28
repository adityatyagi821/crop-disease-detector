import React from 'react';
import { useDropzone } from 'react-dropzone';

const UploadZone = ({ onDrop, image, loading }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    maxFiles: 1,
    disabled: loading,
  });

  return (
    <div
      {...getRootProps()}
      style={{
        border: `2px dashed ${isDragActive ? 'var(--green-500)' : 'var(--gray-300)'}`,
        borderRadius: 'var(--radius-xl)',
        padding: image ? '1rem' : '3rem 2rem',
        textAlign: 'center',
        cursor: loading ? 'not-allowed' : 'pointer',
        background: isDragActive ? 'var(--green-50)' : 'var(--gray-50)',
        transition: 'all 0.2s',
        minHeight: image ? 'auto' : '280px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
      }}
    >
      <input {...getInputProps()} />

      {image ? (
        <img
          src={image.preview}
          alt="Uploaded plant"
          style={{
            maxHeight: '320px',
            maxWidth: '100%',
            borderRadius: 'var(--radius-lg)',
            objectFit: 'cover',
          }}
        />
      ) : (
        <>
          <div style={{ fontSize: '3.5rem' }}>🌱</div>
          <div>
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.25rem' }}>
              {isDragActive ? 'Drop your plant photo here!' : 'Upload a plant photo'}
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)' }}>
              Drag & drop or click to browse · JPG, PNG, WEBP · Max 10MB
            </p>
          </div>
          <div style={{
            display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center',
            fontSize: '0.8rem', color: 'var(--gray-400)'
          }}>
            {['🍅 Tomato', '🥔 Potato', '🌽 Corn', '🍎 Apple', '🍇 Grape'].map(c => (
              <span key={c} style={{
                background: 'white', border: '1px solid var(--gray-200)',
                borderRadius: '9999px', padding: '3px 10px'
              }}>{c}</span>
            ))}
            <span style={{
              background: 'white', border: '1px solid var(--gray-200)',
              borderRadius: '9999px', padding: '3px 10px'
            }}>+9 more</span>
          </div>
        </>
      )}
    </div>
  );
};

export default UploadZone;
