import axios from 'axios';

const rawBaseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
const apiBaseURL = rawBaseURL.replace(/\/?api\/?$/, '');

const apiClient = axios.create({
  baseURL: apiBaseURL,
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => apiClient.post('/api/auth/register', data),
  login: (data) => apiClient.post('/api/auth/login', data),
};

export const glossaryAPI = {
  getAll: (params) => apiClient.get('/api/glossary', { params }),
  getById: (id) => apiClient.get(`/api/glossary/${id}`),
  create: (data) => apiClient.post('/api/admin/glossary', data),
  update: (id, data) => apiClient.put(`/api/admin/glossary/${id}`, data),
  delete: (id) => apiClient.delete(`/api/admin/glossary/${id}`),
};

export const cartAPI = {
  get: () => apiClient.get('/api/cart'),
  add: (data) => apiClient.post('/api/cart/add', data),
  update: (id, data) => apiClient.put(`/api/cart/update/${id}`, data),
  remove: (id) => apiClient.delete(`/api/cart/remove/${id}`),
};

export const orderAPI = {
  place: (data) => apiClient.post('/api/orders/place', data),
  getMyOrders: () => apiClient.get('/api/orders/my'),
  getAllOrders: (params) => apiClient.get('/api/admin/orders', { params }),
};

export const adminAPI = {
  getUsers: () => apiClient.get('/api/admin/users'),
};

export default {};
