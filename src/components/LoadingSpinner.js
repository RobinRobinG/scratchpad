import React from 'react';
import { Box, CircularProgress } from '@material-ui/core';

// A quiet inline spinner where the content will appear.
const LoadingSpinner = ({ open }) =>
  open ? (
    <Box display="flex" justifyContent="center" py={8} role="status" aria-label="Loading">
      <CircularProgress size={28} thickness={4} />
    </Box>
  ) : null;

export default LoadingSpinner;
