import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Alert,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TextField,
  MenuItem,
  IconButton,
  Switch,
  FormControlLabel
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import WarningIcon from '@mui/icons-material/Warning';
import InfoIcon from '@mui/icons-material/Info';
import DeleteIcon from '@mui/icons-material/Delete';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';

const Alerts = () => {
  const [filter, setFilter] = useState('all');
  const [emailAlerts, setEmailAlerts] = useState(true);

  const alerts = [
    { 
      id: 1, 
      severity: 'error', 
      title: 'Website Down', 
      message: 'Main website is not responding (HTTP 503)', 
      source: 'example.com',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
      acknowledged: false
    },
    { 
      id: 2, 
      severity: 'warning', 
      title: 'High CPU Usage', 
      message: 'CPU usage above 90% for 5 minutes', 
      source: 'Server-01',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
      acknowledged: true
    },
    { 
      id: 3, 
      severity: 'info', 
      title: 'Domain Expiry', 
      message: 'Domain expires in 30 days', 
      source: 'example.com',
      timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
      acknowledged: true
    },
    { 
      id: 4, 
      severity: 'success', 
      title: 'Service Restored', 
      message: 'Backup service is back online', 
      source: 'Backup-Server',
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
      acknowledged: true
    },
  ];

  const getSeverityIcon = (severity) => {
    switch(severity) {
      case 'error': return <CancelIcon color="error" />;
      case 'warning': return <WarningIcon color="warning" />;
      case 'info': return <InfoIcon color="info" />;
      case 'success': return <CheckCircleIcon color="success" />;
      default: return <InfoIcon />;
    }
  };

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'error': return 'error';
      case 'warning': return 'warning';
      case 'info': return 'info';
      case 'success': return 'success';
      default: return 'default';
    }
  };

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.severity === filter);

  const stats = {
    total: alerts.length,
    critical: alerts.filter(a => a.severity === 'error').length,
    warnings: alerts.filter(a => a.severity === 'warning').length,
    acknowledged: alerts.filter(a => a.acknowledged).length,
  };

  return (
    <Container maxWidth="xl">
      <Typography variant="h4" gutterBottom>
        Alerts & Notifications
      </Typography>

      {/* Quick Stats */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <Card sx={{ flex: 1, minWidth: 200 }}>
          <CardContent>
            <Typography color="textSecondary" gutterBottom>
              Total Alerts
            </Typography>
            <Typography variant="h4">{stats.total}</Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, minWidth: 200 }}>
          <CardContent>
            <Typography color="textSecondary" gutterBottom>
              Critical
            </Typography>
            <Typography variant="h4" color="error.main">{stats.critical}</Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, minWidth: 200 }}>
          <CardContent>
            <Typography color="textSecondary" gutterBottom>
              Warnings
            </Typography>
            <Typography variant="h4" color="warning.main">{stats.warnings}</Typography>
          </CardContent>
        </Card>
        <Card sx={{ flex: 1, minWidth: 200 }}>
          <CardContent>
            <Typography color="textSecondary" gutterBottom>
              Acknowledged
            </Typography>
            <Typography variant="h4" color="success.main">{stats.acknowledged}</Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Filters and Controls */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <FilterListIcon />
              <TextField
                select
                size="small"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                sx={{ minWidth: 120 }}
              >
                <MenuItem value="all">All Alerts</MenuItem>
                <MenuItem value="error">Critical</MenuItem>
                <MenuItem value="warning">Warnings</MenuItem>
                <MenuItem value="info">Info</MenuItem>
                <MenuItem value="success">Resolved</MenuItem>
              </TextField>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                  />
                }
                label="Email Alerts"
              />
              <Button variant="contained" startIcon={<MarkEmailReadIcon />}>
                Mark All Read
              </Button>
              <Button variant="outlined" color="error" startIcon={<DeleteIcon />}>
                Clear All
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Alerts List */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent Alerts ({filteredAlerts.length})
          </Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Severity</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell>Message</TableCell>
                  <TableCell>Source</TableCell>
                  <TableCell>Time</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAlerts.map((alert) => (
                  <TableRow key={alert.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getSeverityIcon(alert.severity)}
                        <Typography sx={{ textTransform: 'capitalize' }}>
                          {alert.severity}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography fontWeight="medium">
                        {alert.title}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="textSecondary">
                        {alert.message}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={alert.source} 
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={alert.acknowledged ? 'Acknowledged' : 'New'}
                        color={alert.acknowledged ? 'success' : 'warning'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button size="small" variant="text">
                          Details
                        </Button>
                        {!alert.acknowledged && (
                          <Button size="small" variant="contained" color="primary">
                            Acknowledge
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Alert Configuration */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Alert Configuration
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Enable email notifications for critical alerts"
            />
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Enable SMS notifications for system downtime"
            />
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Enable dashboard notifications for all alerts"
            />
            <TextField
              select
              label="Alert Threshold"
              defaultValue="medium"
              fullWidth
            >
              <MenuItem value="low">Low (Only critical issues)</MenuItem>
              <MenuItem value="medium">Medium (Critical & warnings)</MenuItem>
              <MenuItem value="high">High (All alerts)</MenuItem>
            </TextField>
            <Button variant="contained" sx={{ alignSelf: 'flex-start' }}>
              Save Configuration
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Alerts;