import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Monitor endpoints
export const monitorAPI = {
  // Get all monitors
  getAll: (params) => api.get('/monitors', { params }),
  
  // Get single monitor
  getById: (id) => api.get(`/monitors/${id}`),
  
  // Create new monitor
  create: (data) => api.post('/monitors', data),
  
  // Update monitor
  update: (id, data) => api.put(`/monitors/${id}`, data),
  
  // Delete monitor
  delete: (id) => api.delete(`/monitors/${id}`),
  
  // Check monitor status
  check: (id) => api.get(`/monitors/${id}/check`),
  
  // Check all monitors
  checkAll: () => api.get('/monitors/check-all'),
  
  // Get monitor history
  getHistory: (id, params) => api.get(`/monitors/${id}/history`, { params }),
};

// Alert endpoints
export const alertAPI = {
  // Get all alerts
  getAll: (params) => api.get('/alerts', { params }),
  
  // Get alert statistics
  getStats: () => api.get('/alerts/stats'),
  
  // Acknowledge alert
  acknowledge: (id) => api.put(`/alerts/${id}/acknowledge`),
  
  // Delete alert
  delete: (id) => api.delete(`/alerts/${id}`),
  
  // Clear all alerts
  clearAll: () => api.delete('/alerts'),
};

// System endpoints
export const systemAPI = {
  // Get system metrics
  getMetrics: () => api.get('/system/metrics'),
  
  // Get system health
  getHealth: () => api.get('/health'),
  
  // Get system logs
  getLogs: (params) => api.get('/system/logs', { params }),
};

// ML endpoints
export const mlAPI = {
  // Train ML model
  train: (data) => api.post('/ml/train', data),
  
  // Make prediction
  predict: (data) => api.post('/ml/predict', data),
  
  // Get model info
  getModels: () => api.get('/ml/models'),
  
  // Get model performance
  getPerformance: () => api.get('/ml/performance'),
};

// Settings endpoints
export const settingsAPI = {
  // Get settings
  get: () => api.get('/settings'),
  
  // Update settings
  update: (data) => api.put('/settings', data),
  
  // Test email configuration
  testEmail: (data) => api.post('/settings/test-email', data),
};

// Auth endpoints
export const authAPI = {
  // Login
  login: (credentials) => api.post('/auth/login', credentials),
  
  // Register
  register: (data) => api.post('/auth/register', data),
  
  // Logout
  logout: () => api.post('/auth/logout'),
  
  // Refresh token
  refresh: () => api.post('/auth/refresh'),
};

// Domain endpoints
export const domainAPI = {
  // Check domain
  check: (domain) => api.get(`/domains/check/${domain}`),
  
  // Get domain list
  getAll: () => api.get('/domains'),
  
  // Add domain to track
  track: (data) => api.post('/domains/track', data),
};

// Utility functions
export const formatError = (error) => {
  if (error.response) {
    // Server responded with error
    return error.response.data?.message || `Server error: ${error.response.status}`;
  } else if (error.request) {
    // Request made but no response
    return 'No response from server. Please check your connection.';
  } else {
    // Error in request setup
    return error.message || 'An unknown error occurred';
  }
};

// Mock data for development (remove in production)
export const mockData = {
  monitors: [
    {
      id: 1,
      name: 'Example Website',
      type: 'website',
      status: 'up',
      target_url: 'https://example.com',
      response_time: 0.45,
      last_check: new Date().toISOString(),
      check_interval: 300,
      created_at: new Date().toISOString(),
    }
  ],
  alerts: [
    {
      id: 1,
      severity: 'warning',
      title: 'High Response Time',
      message: 'Response time above threshold',
      source: 'example.com',
      timestamp: new Date().toISOString(),
      acknowledged: false,
    }
  ]
};

// Check if running in development mode
export const isDevelopment = process.env.NODE_ENV === 'development';

// Use mock data in development if needed
export const getMockData = (endpoint) => {
  if (!isDevelopment) return null;
  
  switch(endpoint) {
    case '/monitors':
      return Promise.resolve({ data: mockData.monitors });
    case '/alerts':
      return Promise.resolve({ data: mockData.alerts });
    default:
      return null;
  }
};

export default api;