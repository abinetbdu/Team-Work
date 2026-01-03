import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  IconButton,
  Tooltip,
  Box,
  Typography
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import RefreshIcon from '@mui/icons-material/Refresh';
import { monitorAPI } from '../services/api';

const MonitorList = () => {
  const [monitors, setMonitors] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingMonitor, setEditingMonitor] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    target_url: '',
    type: 'website',
    alert_threshold: 0.8,
    email_notifications: true
  });

  useEffect(() => {
    fetchMonitors();
  }, []);

  const fetchMonitors = async () => {
    try {
      const response = await monitorAPI.getAll();
      setMonitors(response.data);
    } catch (error) {
      console.error('Error fetching monitors:', error);
    }
  };

  const handleOpenDialog = (monitor = null) => {
    if (monitor) {
      setEditingMonitor(monitor);
      setFormData({
        name: monitor.name,
        target_url: monitor.target_url,
        type: monitor.type,
        alert_threshold: monitor.alert_threshold,
        email_notifications: monitor.email_notifications
      });
    } else {
      setEditingMonitor(null);
      setFormData({
        name: '',
        target_url: '',
        type: 'website',
        alert_threshold: 0.8,
        email_notifications: true
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingMonitor(null);
  };

  const handleSubmit = async () => {
    try {
      if (editingMonitor) {
        await monitorAPI.update(editingMonitor.id, formData);
      } else {
        await monitorAPI.create(formData);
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
        await monitorAPI.delete(id);
        fetchMonitors();
      } catch (error) {
        console.error('Error deleting monitor:', error);
      }
    }
  };

  const handleCheck = async (id) => {
    try {
      await monitorAPI.check(id);
      fetchMonitors();
    } catch (error) {
      console.error('Error checking monitor:', error);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'up': return 'success';
      case 'down': return 'error';
      default: return 'warning';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'website': return '🌐';
      case 'domain': return '📄';
      case 'system': return '🖥️';
      default: return '❓';
    }
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Monitors</Typography>
        <Box>
          <Button
            variant="contained"
            startIcon={<RefreshIcon />}
            onClick={fetchMonitors}
            sx={{ mr: 2 }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            Add Monitor
          </Button>
        </Box>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Target</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Response Time</TableCell>
              <TableCell>Last Check</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {monitors.map((monitor) => (
              <TableRow key={monitor.id}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography sx={{ mr: 1 }}>{getTypeIcon(monitor.type)}</Typography>
                    {monitor.name}
                  </Box>
                </TableCell>
                <TableCell>{monitor.target_url}</TableCell>
                <TableCell>
                  <Chip 
                    label={monitor.type} 
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={monitor.status || 'Unknown'}
                    color={getStatusColor(monitor.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {monitor.response_time ? `${monitor.response_time.toFixed(2)}s` : 'N/A'}
                </TableCell>
                <TableCell>
                  {monitor.last_check ? 
                    new Date(monitor.last_check).toLocaleString() : 
                    'Never'
                  }
                </TableCell>
                <TableCell>
                  <Tooltip title="Check Now">
                    <IconButton size="small" onClick={() => handleCheck(monitor.id)}>
                      <RefreshIcon fontSize="small" />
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
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingMonitor ? 'Edit Monitor' : 'Add New Monitor'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Monitor Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              margin="normal"
            />
            <TextField
              fullWidth
              label="Target URL/IP"
              value={formData.target_url}
              onChange={(e) => setFormData({...formData, target_url: e.target.value})}
              margin="normal"
              placeholder="https://example.com or 192.168.1.1"
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Monitor Type</InputLabel>
              <Select
                value={formData.type}
                label="Monitor Type"
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <MenuItem value="website">Website Monitoring</MenuItem>
                <MenuItem value="domain">Domain Tracking</MenuItem>
                <MenuItem value="system">System Monitoring</MenuItem>
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Alert Threshold"
              type="number"
              value={formData.alert_threshold}
              onChange={(e) => setFormData({...formData, alert_threshold: parseFloat(e.target.value)})}
              margin="normal"
              InputProps={{ inputProps: { min: 0, max: 1, step: 0.1 } }}
              helperText="0.0 - 1.0 (higher = more sensitive)"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingMonitor ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default MonitorList;