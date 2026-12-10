import axios from 'axios';

// In dev, Vite proxies /api to Express (port 5000). In production set
// VITE_API_URL to the deployed API base, e.g. https://api.namangarg.dev
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  timeout: 8000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ng_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getProjects = () => api.get('/api/projects').then((r) => r.data.data);
export const getSkills = () => api.get('/api/skills').then((r) => r.data.data);
export const getStats = () => api.get('/api/stats').then((r) => r.data.data);
export const registerVisit = () => api.post('/api/visits').then((r) => r.data.data);
export const sendMessage = (payload) => api.post('/api/contact', payload).then((r) => r.data);
export const subscribe = (email) => api.post('/api/subscribe', { email }).then((r) => r.data);
export const login = (email, password) => api.post('/api/auth/login', { email, password }).then((r) => r.data);
export const fetchMessages = () => api.get('/api/contact').then((r) => r.data.data);
export const createProject = (payload) => api.post('/api/projects', payload).then((r) => r.data.data);
export const deleteProject = (id) => api.delete(`/api/projects/${id}`).then((r) => r.data);

export function showToast(message) {
  window.dispatchEvent(new CustomEvent('ng-toast', { detail: message }));
}

export default api;
