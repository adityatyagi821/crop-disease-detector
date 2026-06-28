import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 60000,
});

export const predictDisease = async (imageFile) => {
  const formData = new FormData();
  formData.append('file', imageFile);
  const res = await api.post('/api/predict', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};

export const healthCheck = async () => {
  const res = await api.get('/api/health');
  return res.data;
};

export default api;
