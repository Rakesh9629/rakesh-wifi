<<<<<<< HEAD
import axios from '../api/axiosConfig';

// Auth API
export const authAPI = {
  login: (credentials) => axios.post('/api/auth/login', credentials),
  register: (userData) => axios.post('/api/auth/register', userData),
  refreshToken: () => axios.post('/api/auth/refresh'),
  logout: () => axios.post('/api/auth/logout')
};

// Network API
export const networkAPI = {
  getAll: () => axios.get('/api/networks'),
  getById: (id) => axios.get(`/api/networks/${id}`),
  create: (network) => axios.post('/api/networks', network),
  update: (id, network) => axios.put(`/api/networks/${id}`, network),
  delete: (id) => axios.delete(`/api/networks/${id}`),
  getByUser: (userId) => axios.get(`/api/networks/user/${userId}`)
};

// Device API
export const deviceAPI = {
  getAll: () => axios.get('/api/devices'),
  getById: (id) => axios.get(`/api/devices/${id}`),
  register: (device) => axios.post('/api/devices/register', device),
  update: (id, device) => axios.put(`/api/devices/${id}`, device),
  delete: (id) => axios.delete(`/api/devices/${id}`),
  getByUser: (userId) => axios.get(`/api/devices/user/${userId}`),
  updateStatus: (id, status) => axios.patch(`/api/devices/${id}/status`, { status })
};

// Performance Metrics API
export const metricsAPI = {
  getNetworkMetrics: (networkId) => axios.get(`/api/performance/network/${networkId}`),
  getAllMetrics: () => axios.get('/api/performance/metrics'),
  getMetricsByDateRange: (startDate, endDate) => 
    axios.get(`/api/performance/metrics?start=${startDate}&end=${endDate}`),
  getRealtimeMetrics: () => axios.get('/api/performance/realtime')
};

// Security API
export const securityAPI = {
  getPolicies: () => axios.get('/api/security/policies'),
  createPolicy: (policy) => axios.post('/api/security/policies', policy),
  updatePolicy: (id, policy) => axios.put(`/api/security/policies/${id}`, policy),
  deletePolicy: (id) => axios.delete(`/api/security/policies/${id}`),
  getThreats: () => axios.get('/api/security/threats'),
  scanNetwork: (networkId) => axios.post(`/api/security/scan/${networkId}`)
};

// User Management API
export const userAPI = {
  getAll: () => axios.get('/api/admin/users'),
  getById: (id) => axios.get(`/api/admin/users/${id}`),
  create: (user) => axios.post('/api/admin/users', user),
  update: (id, user) => axios.put(`/api/admin/users/${id}`, user),
  delete: (id) => axios.delete(`/api/admin/users/${id}`),
  updateRole: (id, role) => axios.patch(`/api/admin/users/${id}/role`, { role })
};

// Analytics API
export const analyticsAPI = {
  getDashboardStats: () => axios.get('/api/analytics/dashboard'),
  getNetworkUsage: (period) => axios.get(`/api/analytics/usage?period=${period}`),
  getDeviceStats: () => axios.get('/api/analytics/devices'),
  generateReport: (type, params) => axios.post('/api/analytics/reports', { type, ...params }),
  getReports: () => axios.get('/api/analytics/reports')
};

// System API
export const systemAPI = {
  getSettings: () => axios.get('/api/admin/settings'),
  updateSettings: (settings) => axios.put('/api/admin/settings', settings),
  getAuditLogs: (page = 0, size = 20) => axios.get(`/api/admin/audit?page=${page}&size=${size}`),
  getSystemHealth: () => axios.get('/api/admin/health'),
  backup: () => axios.post('/api/admin/backup'),
  getBackups: () => axios.get('/api/admin/backups')
=======
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/networks";

export const fetchAllNetworks = async () => {
    const response = await axios.get(`${API_BASE_URL}/allNetworks`);
    return response.data;
};

export const getAllNetworks = fetchAllNetworks;

export const addNetwork = async (network) => {
    const response = await axios.post(`${API_BASE_URL}/addNetwork`, network);
    return response.data;
};

export const fetchByType = async (type) => {
    const response = await axios.get(`${API_BASE_URL}/byType?type=${type}`);
    return response.data;
};

export const getNetworksByType = fetchByType;

export const updateNetworkStatus = async (id, status) => {
    const response = await axios.put(`${API_BASE_URL}/${id}/status`, { status });
    return response.data;
};

export const getNetworksSortedBySignal = async () => {
    const response = await axios.get(`${API_BASE_URL}/sortedBySignal`);
    return response.data;
};

export const deleteNetwork = async (id) => {
    await axios.delete(`${API_BASE_URL}/${id}`);
>>>>>>> 11c67140ea7d73452a73773b9f18b997b3b2761f
};