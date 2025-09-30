import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    if (config.method !== 'get') {
      toast.loading('Processing...', { id: config.url });
    }
    return config;
  },
  (error) => {
    toast.error('Request failed');
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    if (response.config.method !== 'get') {
      toast.dismiss(response.config.url);
      const method = response.config.method;
      if (method === 'post') {
        toast.success('Todo created successfully!');
      } else if (method === 'put' || method === 'patch') {
        toast.success('Todo updated successfully!');
      } else if (method === 'delete') {
        toast.success('Todo deleted successfully!');
      }
    }
    return response;
  },
  (error) => {
    toast.dismiss(error.config?.url);
    const message = error.response?.data?.message || 'Something went wrong';
    toast.error(message);
    return Promise.reject(error);
  }
);

// Todos API
export const todoAPI = {
  getAll: (params = {}) => api.get('/todos', { params }),
  getById: (id) => api.get(`/todos/${id}`),
  create: (data) => api.post('/todos', data),
  update: (id, data) => api.put(`/todos/${id}`, data),
  delete: (id) => api.delete(`/todos/${id}`),
  toggle: (id) => api.patch(`/todos/${id}/toggle`),
};

export default api;