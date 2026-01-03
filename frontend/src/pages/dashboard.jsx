import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
  Button,
  TextField,
  MenuItem
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import RefreshIcon from '@mui/icons-material/Refresh';
import AddIcon from '@mui/icons-material/Add';
import StatusCard from '../components/StatusCard';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 8,
    up: 6,
    down: 1,
    warnings: 1,
    avgResponse: 0.45
  });
  const [monitors, setMonitors] = useState([]);
  const [timeRange, setTimeRange] = useState('24h');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API calls
      setTimeout(() => {
        setStats({
          total: 8,
          up: 6,
          down: 1,
          warnings: 1,
          avgResponse: 0.45
        });

        setMonitors([
          { id: 1, name: 'Main Website', type: 'website', status: 'up', response_time: 0.45, last_check: new Date().toISOString() },
          { id: 2, name: 'API Gateway', type: 'website', status: 'up', response_time: 0.23, last_check: new Date().toISOString() },
          { id: 3, name: 'Database Server', type: 'system', status: 'warning', response_time: 1.2, last_check: new Date().toISOString() },
          { id: 4, name: 'example.com', type: 'domain', status: 'up', last_check: new Date().toISOString() },
          { id: 5, name: 'Backup Server', type: 'system', status: 'down', response_time: 0, last_check: new Date().toISOString() },
        ]);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const responseTimeData = [
    { time: '00:00', value: 0.4 },
    { time: '04:00', value: 0.3 },
    { time: '08:00', value: 0.5 },
    { time: '12:00', value: 0.8 },
    { time: '16:00', value: 0.6 },
    { time: '20:00', value: 0.4 },
    { time: '24:00', value: 0.3 },
  ];

  const threatData = [
    { name: 'Normal', value: 85, color: '#4caf50' },
    { name: 'Suspicious', value: 10, color: '#ff9800' },
    { name: 'Malicious', value: 5, color: '#f44336' },
  ];

  const systemData = [
    { name: 'CPU', usage: 65 },
    { name: 'Memory', usage: 45 },
    { name: 'Disk', usage: 30 },
    { name: 'Network', usage: 25 },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'up': return 'success';
      case 'down': return 'error';
      case 'warning': return 'warning';
      default: return 'default';
    }
  };

  const uptimePercentage = stats.total > 0 ? ((stats.up / stats.total) * 100).toFixed(1) : 0;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4">Dashboard</Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <TextField
            select
            size="small"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            sx={{ minWidth: 120 }}
          >
            <MenuItem value="1h">Last Hour</MenuItem>
            <MenuItem value="24h">Last 24 Hours</MenuItem>
            <MenuItem value="7d">Last 7 Days</MenuItem>
            <MenuItem value="30d">Last 30 Days</MenuItem>
          </TextField>
          <Button
            variant="contained"
            startIcon={<RefreshIcon />}
            onClick={fetchData}
            disabled={loading}
          >
            Refresh
          </Button>
          <Button
            variant="outlined"
            startIcon={<AddIcon />}
          >
            Add Monitor
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatusCard 
            title="Total Monitors" 
            value={stats.total}
            type="default"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatusCard 
            title="Operational" 
            value={stats.up}
            type="success"
            trend="up"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatusCard 
            title="Issues" 
            value={stats.down}
            type="error"
            trend="down"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatusCard 
            title="Uptime" 
            value={`${uptimePercentage}%`}
            subtext="Overall availability"
            type="progress"
          />
        </Grid>
      </Grid>

      {/* Charts Row 1 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Response Time Trend
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="time" stroke="#fff" />
                <YAxis stroke="#fff" label={{ value: 'Seconds', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e3a5f', border: '1px solid #2d4a7a' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  name="Response Time"
                  stroke="#2196f3" 
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Threat Detection Analysis
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={threatData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {threatData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e3a5f', border: '1px solid #2d4a7a' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts Row 2 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              System Resource Usage
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={systemData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="name" stroke="#fff" />
                <YAxis stroke="#fff" label={{ value: 'Usage %', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e3a5f', border: '1px solid #2d4a7a' }}
                  formatter={(value) => [`${value}%`, 'Usage']}
                />
                <Legend />
                <Bar 
                  dataKey="usage" 
                  name="Resource Usage" 
                  fill="#8884d8"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
              <Alert severity="info" sx={{ bgcolor: 'rgba(33, 150, 243, 0.1)' }}>
                Domain "example.com" expires in 30 days
              </Alert>
              <Alert severity="success" sx={{ bgcolor: 'rgba(76, 175, 80, 0.1)' }}>
                All systems operational - Last check: 2 minutes ago
              </Alert>
              <Alert severity="warning" sx={{ bgcolor: 'rgba(255, 152, 0, 0.1)' }}>
                High response time detected on Database Server
              </Alert>
              <Alert severity="error" sx={{ bgcolor: 'rgba(244, 67, 54, 0.1)' }}>
                Backup Server is down - Investigating
              </Alert>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Recent Monitors Table */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Active Monitors</Typography>
          <Button size="small" variant="text" color="primary">
            View All
          </Button>
        </Box>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Response Time</TableCell>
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
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={monitor.status}
                      color={getStatusColor(monitor.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {monitor.response_time ? `${monitor.response_time.toFixed(2)}s` : 'N/A'}
                  </TableCell>
                  <TableCell>
                    {new Date(monitor.last_check).toLocaleTimeString()}
                  </TableCell>
                  <TableCell>
                    <Button size="small" variant="text">
                      Check Now
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Quick Stats */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                ML Detection Accuracy
              </Typography>
              <Typography variant="h4" color="#4caf50">
                94.5%
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={94.5} 
                sx={{ mt: 1 }}
                color="success"
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Threats Blocked Today
              </Typography>
              <Typography variant="h4" color="#f44336">
                128
              </Typography>
              <Typography variant="body2" color="textSecondary">
                12 suspicious activities detected
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Avg. Response Time
              </Typography>
              <Typography variant="h4" color="#2196f3">
                {stats.avgResponse.toFixed(2)}s
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Within acceptable limits
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;