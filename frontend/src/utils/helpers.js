/**
 * Utility functions for the CyberGuard application
 */

// Format time duration
export const formatDuration = (seconds) => {
  if (seconds < 60) {
    return `${seconds}s`;
  } else if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    return `${minutes}m`;
  } else if (seconds < 86400) {
    const hours = Math.floor(seconds / 3600);
    return `${hours}h`;
  } else {
    const days = Math.floor(seconds / 86400);
    return `${days}d`;
  }
};

// Format date
export const formatDate = (dateString, includeTime = true) => {
  const date = new Date(dateString);
  const options = { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    ...(includeTime && { hour: '2-digit', minute: '2-digit' })
  };
  return date.toLocaleDateString('en-US', options);
};

// Format bytes to human readable
export const formatBytes = (bytes, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

// Calculate uptime percentage
export const calculateUptime = (upCount, totalCount) => {
  if (totalCount === 0) return 0;
  return ((upCount / totalCount) * 100).toFixed(2);
};

// Get status color
export const getStatusColor = (status) => {
  switch(status?.toLowerCase()) {
    case 'up':
    case 'healthy':
    case 'success':
      return '#4caf50';
    case 'down':
    case 'error':
    case 'critical':
      return '#f44336';
    case 'warning':
    case 'degraded':
      return '#ff9800';
    case 'unknown':
    case 'pending':
      return '#9e9e9e';
    default:
      return '#2196f3';
  }
};

// Get status text
export const getStatusText = (status) => {
  switch(status?.toLowerCase()) {
    case 'up': return 'Operational';
    case 'down': return 'Down';
    case 'warning': return 'Degraded';
    case 'unknown': return 'Unknown';
    default: return status || 'Unknown';
  }
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Generate random ID
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

// Validate URL
export const isValidUrl = (string) => {
  try {
    const url = new URL(string);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (_) {
    return false;
  }
};

// Validate email
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Format response time
export const formatResponseTime = (time) => {
  if (time === null || time === undefined) return 'N/A';
  if (time < 1) return `${(time * 1000).toFixed(0)}ms`;
  return `${time.toFixed(2)}s`;
};

// Get monitor icon based on type
export const getMonitorIcon = (type) => {
  switch(type?.toLowerCase()) {
    case 'website': return '🌐';
    case 'system': return '🖥️';
    case 'domain': return '📄';
    case 'api': return '⚡';
    default: return '📊';
  }
};

// Local storage helper
export const storage = {
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },
  
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },
  
  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};

// Theme helper
export const theme = {
  colors: {
    primary: '#2196f3',
    secondary: '#f50057',
    success: '#4caf50',
    error: '#f44336',
    warning: '#ff9800',
    info: '#2196f3',
    background: {
      dark: '#0a1929',
      paper: '#1e3a5f',
      light: '#2d4a7a'
    }
  }
};