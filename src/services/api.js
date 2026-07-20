import axios from 'axios';

const api = axios.create({
  baseURL: 'http://xujong2.iptime.org:8000',
  timeout: 5000,
});

export const checkServerHealth = async () => {
  const response = await api.get('/docs');
  return response.data;
};

export default api;