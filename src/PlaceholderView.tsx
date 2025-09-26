import React from 'react';
import { Paper, Typography } from '@mui/material';

const PlaceholderView: React.FC<{ title: string }> = ({ title }) => (
  <Paper sx={{ p: 4 }}>
    <Typography variant="h4" color="primary" gutterBottom>
      {title}
    </Typography>
    <Typography variant="body1">This section is under construction.</Typography>
  </Paper>
);

export default PlaceholderView;
