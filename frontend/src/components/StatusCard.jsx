import React from 'react';
import { Card, CardContent, Typography, LinearProgress, Box } from '@mui/material';
import { TrendingUp, TrendingDown, Warning } from '@mui/icons-material';

const StatusCard = ({ title, value, subtext, trend, type = 'default' }) => {
  const getColor = () => {
    switch(type) {
      case 'success': return '#4caf50';
      case 'error': return '#f44336';
      case 'warning': return '#ff9800';
      default: return '#2196f3';
    }
  };

  const getIcon = () => {
    if (trend === 'up') return <TrendingUp sx={{ color: '#4caf50' }} />;
    if (trend === 'down') return <TrendingDown sx={{ color: '#f44336' }} />;
    if (trend === 'warning') return <Warning sx={{ color: '#ff9800' }} />;
    return null;
  };

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Typography color="textSecondary" gutterBottom>
            {title}
          </Typography>
          {getIcon()}
        </Box>
        <Typography variant="h4" component="div" sx={{ color: getColor() }}>
          {value}
        </Typography>
        {subtext && (
          <Typography variant="body2" color="textSecondary">
            {subtext}
          </Typography>
        )}
        {type === 'progress' && (
          <LinearProgress 
            variant="determinate" 
            value={parseInt(value)} 
            sx={{ mt: 2 }}
            color={parseInt(value) > 90 ? 'success' : parseInt(value) > 70 ? 'warning' : 'error'}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default StatusCard;