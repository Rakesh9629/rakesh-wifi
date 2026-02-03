import axiosClient from './axiosClient';
import { mockLogin, mockRegister, mockGetCurrentUser } from '../services/mockAuth';

const USE_MOCK = import.meta.env.VITE_ENABLE_MSW === 'true';

// Auth endpoints
export const authAPI = {
  login: (credentials) => {
    if (USE_MOCK) return mockLogin(credentials.email, credentials.password);
    return axiosClient.post('/auth/login', credentials);
  },
  register: (userData) => {
    if (USE_MOCK) return mockRegister(userData);
    return axiosClient.post('/auth/register', userData);
  },
  logout: () => axiosClient.post('/auth/logout'),
  refresh: () => axiosClient.post('/auth/refresh'),
  getCurrentUser: () => {
    if (USE_MOCK) return mockGetCurrentUser();
    return axiosClient.get('/auth/me');
  }
};

// Network endpoints
export const networkAPI = {
  getAll: () => axiosClient.get('/api/networks'),
  getById: (id) => axiosClient.get(`/api/networks/${id}`),
  create: (data) => axiosClient.post('/api/networks', data),
  update: (id, data) => axiosClient.put(`/api/networks/${id}`, data),
  delete: (id) => axiosClient.delete(`/api/networks/${id}`)
};

// Device endpoints
export const deviceAPI = {
  getAll: () => axiosClient.get('/api/devices'),
  getById: (id) => axiosClient.get(`/api/devices/${id}`),
  register: (data) => axiosClient.post('/api/devices/register', data),
  update: (id, data) => axiosClient.put(`/api/devices/${id}`, data),
  delete: (id) => axiosClient.delete(`/api/devices/${id}`),
  approve: (id) => axiosClient.post(`/api/devices/${id}/approve`),
  getSessions: (id) => axiosClient.get(`/api/devices/${id}/sessions`)
};

// Access Point endpoints
export const accessPointAPI = {
  getAll: () => axiosClient.get('/api/accesspoints'),
  getById: (id) => axiosClient.get(`/api/accesspoints/${id}`),
  createAccessPoint: (data) => axiosClient.post('/api/accesspoints', data),
  updateAccessPoint: (id, data) => axiosClient.put(`/api/accesspoints/${id}`, data),
  deleteAccessPoint: (id) => axiosClient.delete(`/api/accesspoints/${id}`),
  updateConfig: (id, config) => axiosClient.put(`/api/accesspoints/${id}/config`, config),
  restart: (id) => axiosClient.post(`/api/accesspoints/${id}/restart`),
  getMetrics: (id) => axiosClient.get(`/api/accesspoints/${id}/metrics`)
};

// Monitoring endpoints
export const monitoringAPI = {
  getNetworks: () => axiosClient.get('/api/monitoring/networks'),
  getDevices: (id) => axiosClient.get(`/api/monitoring/devices/${id}`),
  getConnections: () => axiosClient.get('/api/monitoring/connections'),
  getAlerts: () => axiosClient.get('/api/monitoring/alerts')
};

// Analytics endpoints
export const analyticsAPI = {
  getUsage: (params) => axiosClient.get('/api/analytics/usage', { params }),
  getSecurity: (params) => axiosClient.get('/api/analytics/security', { params }),
  exportReport: (type, params) => axiosClient.get(`/api/analytics/export/${type}`, { 
    params, 
    responseType: 'blob' 
  })
};

// Security endpoints
export const securityAPI = {
  getPolicies: () => axiosClient.get('/api/securitypolicies'),
  createPolicy: (data) => axiosClient.post('/api/securitypolicies', data),
  updatePolicy: (id, data) => axiosClient.put(`/api/securitypolicies/${id}`, data),
  deletePolicy: (id) => axiosClient.delete(`/api/securitypolicies/${id}`),
  getIncidents: () => axiosClient.get('/api/security/incidents'),
  getThreats: () => axiosClient.get('/api/security/threats')
};

// Admin endpoints
export const adminAPI = {
  getUsers: () => axiosClient.get('/api/users'),
  createUser: (data) => axiosClient.post('/api/users', data),
  deleteUser: (id) => axiosClient.delete(`/api/users/${id}`),
  toggleStatus: (id) => axiosClient.put(`/api/users/${id}/toggle-status`)
};

// Feedback endpoints
export const feedbackAPI = {
  getAll: () => axiosClient.get('/api/feedback'),
  create: (data) => axiosClient.post('/api/feedback', data),
  updateStatus: (id, status) => axiosClient.put(`/api/feedback/${id}/status`, null, { params: { status } }),
  delete: (id) => axiosClient.delete(`/api/feedback/${id}`),
  getByStatus: (status) => axiosClient.get(`/api/feedback/status/${status}`)
};