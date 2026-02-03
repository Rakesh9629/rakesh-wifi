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
};