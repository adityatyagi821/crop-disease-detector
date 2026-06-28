import { useState, useCallback } from 'react';
import { predictDisease } from '../utils/api';

export const useImageUpload = () => {
  const [image, setImage]       = useState(null);   // { file, preview }
  const [result, setResult]     = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    setImage({ file, preview: URL.createObjectURL(file) });
    setResult(null);
    setError(null);
  }, []);

  const analyze = async () => {
    if (!image?.file) return;
    setLoading(true);
    setError(null);
    try {
      const data = await predictDisease(image.file);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    if (image?.preview) URL.revokeObjectURL(image.preview);
    setImage(null);
    setResult(null);
    setError(null);
  };

  return { image, result, loading, error, onDrop, analyze, reset };
};
