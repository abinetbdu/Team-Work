/**
 * Application constants
 */

export const MONITOR_TYPES = {
  WEBSITE: 'website',
  SYSTEM: 'system',
  DOMAIN: 'domain',
  API: 'api'
};

export const MONITOR_TYPE_OPTIONS = [
  { value: 'website', label: 'Website', icon: '🌐' },
  { value: 'system', label: 'System', icon: '🖥️' },
  { value: 'domain', label: 'Domain', icon: '📄' },
  { value: 'api', label: 'API', icon: '⚡' },
];

export const STATUS_TYPES = {
  UP: 'up',
  DOWN: 'down',
  WARNING: 'warning',
  UNKNOWN: 'unknown'
};

export const ALERT_SEVERITY = {
  CRITICAL: 'critical',
  WARNING: 'warning',
  INFO: 'info',
  SUCCESS: 'success'
};

export const CHECK_INTERVALS = [
  { value: 30, label: '30 seconds' },
  { value: 60, label: '1 minute' },
  { value: 300, label: '5 minutes' },
  { value: 900, label: '15 minutes' },
  { value: 1800, label: '30 minutes' },
  { value: 3600, label: '1 hour' },
  { value: 7200, label: '2 hours' },
  { value: 86400, label: '1 day' },
];

export const ALERT_THRESHOLDS = [
  { value: 0.5, label: 'Low (0.5)' },
  { value: 0.7, label: 'Medium (0.7)' },
  { value: 0.8, label: 'High (0.8)' },
  { value: 0.9, label: 'Critical (0.9)' },
];

export const RETENTION_PERIODS = [
  { value: 7, label: '7 days' },
  { value: 30, label: '30 days' },
  { value: 90, label: '90 days' },
  { value: 365, label: '1 year' },
];

export const ML_MODELS = [
  { id: 'anomaly', name: 'Anomaly Detection', accuracy: 94.5 },
  { id: 'classification', name: 'Threat Classification', accuracy: 89.2 },
  { id: 'prediction', name: 'Performance Prediction', accuracy: 91.8 },
];

export const INTEGRATIONS = [
  { name: 'Slack', enabled: true },
  { name: 'Discord', enabled: false },
  { name: 'Telegram', enabled: true },
  { name: 'Email', enabled: true },
  { name: 'SMS', enabled: false },
  { name: 'Webhook', enabled: true },
];

export const DEFAULT_SETTINGS = {
  emailNotifications: true,
  alertThreshold: 0.8,
  checkInterval: 300,
  retentionDays: 30,
  mlEnabled: true,
  autoTrain: true,
};

export const API_ENDPOINTS = {
  MONITORS: '/api/v1/monitors',
  ALERTS: '/api/v1/alerts',
  SYSTEM: '/api/v1/system',
  ML: '/api/v1/ml',
  SETTINGS: '/api/v1/settings',
  AUTH: '/api/v1/auth',
  DOMAINS: '/api/v1/domains',
};

export const CHART_COLORS = {
  primary: '#2196f3',
  success: '#4caf50',
  error: '#f44336',
  warning: '#ff9800',
  info: '#2196f3',
  purple: '#9c27b0',
  teal: '#009688',
  orange: '#ff5722',
};