import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Alert,
  Tabs,
  Tab,
  Divider,
  Grid,
  MenuItem,
  Chip
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import EmailIcon from '@mui/icons-material/Email';
import SecurityIcon from '@mui/icons-material/Security';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ApiIcon from '@mui/icons-material/Api';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';

const Settings = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    alertThreshold: 0.8,
    checkInterval: 300,
    retentionDays: 30,
    emailAddress: 'admin@example.com',
    smtpServer: 'smtp.gmail.com',
    smtpPort: 587,
    apiKey: '••••••••••••••••',
    mlEnabled: true,
    autoTrain: true,
  });

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    console.log('Saving settings:', settings);
    // Here you would make an API call to save settings
    alert('Settings saved successfully!');
  };

  const TabPanel = ({ children, value, index }) => {
    return (
      <div role="tabpanel" hidden={value !== index}>
        {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
      </div>
    );
  };

  return (
    <Container maxWidth="xl">
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        Configure your monitoring system preferences, notifications, and integration settings.
      </Alert>

      <Card>
        <CardContent>
          <Tabs value={activeTab} onChange={handleTabChange} sx={{ mb: 2 }}>
            <Tab icon={<NotificationsIcon />} label="Notifications" />
            <Tab icon={<SecurityIcon />} label="Security" />
            <Tab icon={<EmailIcon />} label="Email" />
            <Tab icon={<ApiIcon />} label="API" />
            <Tab icon={<IntegrationInstructionsIcon />} label="ML/Integrations" />
          </Tabs>

          <Divider sx={{ mb: 3 }} />

          {/* Notifications Tab */}
          <TabPanel value={activeTab} index={0}>
            <Typography variant="h6" gutterBottom>
              Notification Settings
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      Alert Preferences
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.emailNotifications}
                            onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                          />
                        }
                        label="Email Notifications"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.smsNotifications}
                            onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
                          />
                        }
                        label="SMS Notifications"
                      />
                      <TextField
                        select
                        label="Alert Threshold"
                        value={settings.alertThreshold}
                        onChange={(e) => handleSettingChange('alertThreshold', parseFloat(e.target.value))}
                        fullWidth
                      >
                        <MenuItem value={0.5}>Low (0.5)</MenuItem>
                        <MenuItem value={0.7}>Medium (0.7)</MenuItem>
                        <MenuItem value={0.8}>High (0.8)</MenuItem>
                        <MenuItem value={0.9}>Critical (0.9)</MenuItem>
                      </TextField>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      Monitoring Settings
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <TextField
                        select
                        label="Default Check Interval"
                        value={settings.checkInterval}
                        onChange={(e) => handleSettingChange('checkInterval', parseInt(e.target.value))}
                        fullWidth
                      >
                        <MenuItem value={30}>30 seconds</MenuItem>
                        <MenuItem value={60}>1 minute</MenuItem>
                        <MenuItem value={300}>5 minutes</MenuItem>
                        <MenuItem value={900}>15 minutes</MenuItem>
                        <MenuItem value={3600}>1 hour</MenuItem>
                      </TextField>
                      <TextField
                        select
                        label="Data Retention"
                        value={settings.retentionDays}
                        onChange={(e) => handleSettingChange('retentionDays', parseInt(e.target.value))}
                        fullWidth
                      >
                        <MenuItem value={7}>7 days</MenuItem>
                        <MenuItem value={30}>30 days</MenuItem>
                        <MenuItem value={90}>90 days</MenuItem>
                        <MenuItem value={365}>1 year</MenuItem>
                      </TextField>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Security Tab */}
          <TabPanel value={activeTab} index={1}>
            <Typography variant="h6" gutterBottom>
              Security Settings
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      Authentication
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <TextField
                        label="Current Password"
                        type="password"
                        fullWidth
                      />
                      <TextField
                        label="New Password"
                        type="password"
                        fullWidth
                      />
                      <TextField
                        label="Confirm New Password"
                        type="password"
                        fullWidth
                      />
                      <Button variant="contained">
                        Change Password
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      Session Management
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <FormControlLabel
                        control={<Switch defaultChecked />}
                        label="Require 2FA for admin access"
                      />
                      <FormControlLabel
                        control={<Switch defaultChecked />}
                        label="Auto-logout after 30 minutes"
                      />
                      <FormControlLabel
                        control={<Switch />}
                        label="Limit login attempts"
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Email Tab */}
          <TabPanel value={activeTab} index={2}>
            <Typography variant="h6" gutterBottom>
              Email Configuration
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      SMTP Settings
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <TextField
                        label="Email Address"
                        value={settings.emailAddress}
                        onChange={(e) => handleSettingChange('emailAddress', e.target.value)}
                        fullWidth
                      />
                      <TextField
                        label="SMTP Server"
                        value={settings.smtpServer}
                        onChange={(e) => handleSettingChange('smtpServer', e.target.value)}
                        fullWidth
                      />
                      <TextField
                        label="SMTP Port"
                        type="number"
                        value={settings.smtpPort}
                        onChange={(e) => handleSettingChange('smtpPort', parseInt(e.target.value))}
                        fullWidth
                      />
                      <TextField
                        label="SMTP Username"
                        type="password"
                        fullWidth
                      />
                      <TextField
                        label="SMTP Password"
                        type="password"
                        fullWidth
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      Test Email Configuration
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
                      <Alert severity="info">
                        Send a test email to verify your configuration
                      </Alert>
                      <TextField
                        label="Test Email Address"
                        placeholder="test@example.com"
                        fullWidth
                      />
                      <Button variant="contained" color="primary">
                        Send Test Email
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* API Tab */}
          <TabPanel value={activeTab} index={3}>
            <Typography variant="h6" gutterBottom>
              API Settings
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      API Keys
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Alert severity="warning">
                        Keep your API keys secure. Do not share them publicly.
                      </Alert>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <TextField
                          label="API Key"
                          value={settings.apiKey}
                          fullWidth
                          disabled
                        />
                        <Button variant="outlined">
                          Copy
                        </Button>
                        <Button variant="outlined" color="error">
                          Regenerate
                        </Button>
                      </Box>
                      <TextField
                        label="API Rate Limit"
                        defaultValue="1000"
                        helperText="Requests per hour"
                        fullWidth
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      Webhooks
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <TextField
                        label="Webhook URL"
                        placeholder="https://example.com/webhook"
                        fullWidth
                      />
                      <TextField
                        select
                        label="Webhook Events"
                        defaultValue={['alerts', 'status']}
                        SelectProps={{ multiple: true }}
                        fullWidth
                      >
                        <MenuItem value="alerts">Alerts</MenuItem>
                        <MenuItem value="status">Status Changes</MenuItem>
                        <MenuItem value="metrics">Metrics</MenuItem>
                        <MenuItem value="all">All Events</MenuItem>
                      </TextField>
                      <Button variant="contained">
                        Test Webhook
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* ML/Integrations Tab */}
          <TabPanel value={activeTab} index={4}>
            <Typography variant="h6" gutterBottom>
              Machine Learning & Integrations
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      ML Settings
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.mlEnabled}
                            onChange={(e) => handleSettingChange('mlEnabled', e.target.checked)}
                          />
                        }
                        label="Enable ML Threat Detection"
                      />
                      <FormControlLabel
                        control={
                          <Switch
                            checked={settings.autoTrain}
                            onChange={(e) => handleSettingChange('autoTrain', e.target.checked)}
                          />
                        }
                        label="Auto-train ML Models"
                      />
                      <TextField
                        select
                        label="ML Model Sensitivity"
                        defaultValue="medium"
                        fullWidth
                      >
                        <MenuItem value="low">Low (Fewer false positives)</MenuItem>
                        <MenuItem value="medium">Medium (Balanced)</MenuItem>
                        <MenuItem value="high">High (More detection)</MenuItem>
                      </TextField>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        <Chip label="Anomaly Detection" color="primary" />
                        <Chip label="Pattern Recognition" color="primary" />
                        <Chip label="Threat Classification" color="primary" />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle1" gutterBottom>
                      Integrations
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <FormControlLabel
                        control={<Switch defaultChecked />}
                        label="Slack Integration"
                      />
                      <FormControlLabel
                        control={<Switch />}
                        label="Discord Integration"
                      />
                      <FormControlLabel
                        control={<Switch defaultChecked />}
                        label="Telegram Bot"
                      />
                      <FormControlLabel
                        control={<Switch />}
                        label="PagerDuty Integration"
                      />
                      <Button variant="contained" sx={{ alignSelf: 'flex-start' }}>
                        Add Integration
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Save Button */}
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              size="large"
              onClick={handleSave}
            >
              Save All Settings
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default Settings;