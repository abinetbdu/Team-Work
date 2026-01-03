import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Switch,
  FormControlLabel,
  Tooltip,
  Alert
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';
import VisibilityIcon from '@mui/icons-material/Visibility';
import api from '../services/api';

const Monitors = () => {
  const [monitors, setMonitors] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedMonitor, setSelectedMonitor] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    target_url: '',
    type: 'website',
    check_interval: 300,
    alert_threshold: 0.8,
    email_notifications: true,
    active: true
  });

  useEffect(() => {
    fetchMonitors();
  }, []);

  const fetchMonitors = async () => {
    try {
      // Mock data - replace with actual API
      setMonitors([
        { id: 1, name: 'Main Website', type: 'website', status: 'up', target_url: 'https://example.com', check_interval: 300, last_check: new Date().toISOString() },
        { id: 2, name: 'API Server', type: 'website', status: 'up', target_url: 'https://api.example.com', check_interval: 60, last_check: new Date().toISOString() },
        { id: 3, name: 'Database', type: 'system', status: 'warning', target_url: '192.168.1.100', check_interval: 30, last_check: new Date().toISOString() },
        { id: 4, name: 'example.com', type: 'domain', status: 'up', target_url: 'example.com', check_interval: 86400, last_check: new Date().toISOString() },
        { id: 5, name: 'Backup Server', type: 'system', status: 'down', target_url: '192.168.1.101', check_interval: 60, last_check: new Date().toISOString() },
      ]);
    } catch (error) {
      console.error('Error fetching monitors:', error);
    }
  };

  const handleOpenDialog = (monitor = null) => {
    if (monitor) {
      setSelectedMonitor(monitor);
      setFormData({
        name: monitor.name,
        target_url: monitor.target_url,
        type: monitor.type,
        check_interval: monitor.check_interval,
        alert_threshold: 0.8,
        email_notifications: true,
        active: true
      });
    } else {
      setSelectedMonitor(null);
      setFormData({
        name: '',
        target_url: '',
        type: 'website',
        check_interval: 300,
        alert_threshold: 0.8,
        email_notifications: true,
        active: true
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedMonitor(null);
  };

  const handleSubmit = async () => {
    try {
      if (selectedMonitor) {
        // Update monitor
        console.log('Updating monitor:', formData);
      } else {
        // Create monitor
        console.log('Creating monitor:', formData);
      }
      handleCloseDialog();
      fetchMonitors();
    } catch (error) {
      console.error('Error saving monitor:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this monitor?')) {
      try {
        console.log('Deleting monitor:', id);
        fetchMonitors();
      } catch (error) {
        console.error('Error deleting monitor:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'up': return 'success';
      case 'down': return 'error';
      case 'warning': return 'warning';
      default: return 'default';
    }
  };

  const formatInterval = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds/60)}m`;
    if (seconds < 86400) return `${Math.floor(seconds/3600)}h`;
    return `${Math.floor(seconds/86400)}d`;
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Monitors</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={fetchMonitors}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            Add Monitor
          </Button>
        </Box>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Monitor your websites, systems, and domains for availability, performance, and security threats.
      </Alert>

      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Target</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Check Interval</TableCell>
                  <TableCell>Last Check</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {monitors.map((monitor) => (
                  <TableRow key={monitor.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {monitor.type === 'website' && '🌐'}
                        {monitor.type === 'system' && '🖥️'}
                        {monitor.type === 'domain' && '📄'}
                        <Typography>{monitor.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={monitor.type} 
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="textSecondary">
                        {monitor.target_url}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        label={monitor.status}
                        color={getStatusColor(monitor.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {formatInterval(monitor.check_interval)}
                    </TableCell>
                    <TableCell>
                      {new Date(monitor.last_check).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="View Details">
                          <IconButton size="small">
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton size="small" onClick={() => handleOpenDialog(monitor)}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton size="small" onClick={() => handleDelete(monitor.id)}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedMonitor ? 'Edit Monitor' : 'Add New Monitor'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              fullWidth
              label="Monitor Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
            <TextField
              fullWidth
              label="Target URL / IP / Domain"
              value={formData.target_url}
              onChange={(e) => setFormData({...formData, target_url: e.target.value})}
              placeholder="https://example.com or 192.168.1.1 or example.com"
              required
            />
            <TextField
              select
              fullWidth
              label="Monitor Type"
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
            >
              <MenuItem value="website">Website Monitoring</MenuItem>
              <MenuItem value="system">System Monitoring</MenuItem>
              <MenuItem value="domain">Domain Tracking</MenuItem>
            </TextField>
            <TextField
              select
              fullWidth
              label="Check Interval"
              value={formData.check_interval}
              onChange={(e) => setFormData({...formData, check_interval: e.target.value})}
            >
              <MenuItem value={30}>30 seconds</MenuItem>
              <MenuItem value={60}>1 minute</MenuItem>
              <MenuItem value={300}>5 minutes</MenuItem>
              <MenuItem value={900}>15 minutes</MenuItem>
              <MenuItem value={1800}>30 minutes</MenuItem>
              <MenuItem value={3600}>1 hour</MenuItem>
              <MenuItem value={86400}>1 day</MenuItem>
            </TextField>
            <TextField
              fullWidth
              label="Alert Threshold"
              type="number"
              value={formData.alert_threshold}
              onChange={(e) => setFormData({...formData, alert_threshold: parseFloat(e.target.value)})}
              InputProps={{ inputProps: { min: 0, max: 1, step: 0.1 } }}
              helperText="0.0 - 1.0 (higher = more sensitive to anomalies)"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={formData.email_notifications}
                  onChange={(e) => setFormData({...formData, email_notifications: e.target.checked})}
                />
              }
              label="Email Notifications"
            />
            <FormControlLabel
              control={
                <Switch
                  checked={formData.active}
                  onChange={(e) => setFormData({...formData, active: e.target.checked})}
                />
              }
              label="Active Monitoring"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {selectedMonitor ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Statistics */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Monitors
              </Typography>
              <Typography variant="h4">8</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Active Checks
              </Typography>
              <Typography variant="h4" color="success.main">142</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Alerts Today
              </Typography>
              <Typography variant="h4" color="warning.main">3</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Avg. Uptime
              </Typography>
              <Typography variant="h4">99.2%</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Monitors;