import axios from 'axios';

const request = axios.create({
  baseURL: '/api/v1',
  timeout: 15000,
});

request.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

request.interceptors.response.use(
  (response) => {
    const res = response.data;

    if (res.code !== 0) {
      return Promise.reject(new Error(res.message || 'Request failed.'));
    }

    return res.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token');
      window.location.href = '/login';
    }

    const message =
      error.response?.data?.message || error.message || 'Network error.';

    return Promise.reject(new Error(message));
  },
);

export default request;
