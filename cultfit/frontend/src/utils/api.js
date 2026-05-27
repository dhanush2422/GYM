import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

// Attach token on every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('healthfit_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('healthfit_token');
      localStorage.removeItem('healthfit_user');
      window.location.href = '/';
    }
    return Promise.reject(err);
  }
);

export default api;
