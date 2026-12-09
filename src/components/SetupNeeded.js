import React from 'react';
import { Box, Typography } from '@material-ui/core';
import Content from './Content';

// Shown when the Supabase keys are missing, instead of a blank page.
const SetupNeeded = () => (
  <Content sheet>
    <Box display="flex" flexDirection="column" alignItems="flex-start" mt={6}>
      <Typography variant="h5" gutterBottom>
        Scratchpad isn't connected to a database yet
      </Typography>
      <Typography variant="body1" gutterBottom>
        Set <code>REACT_APP_SUPABASE_URL</code> and{' '}
        <code>REACT_APP_SUPABASE_ANON_KEY</code> (in <code>.env.local</code>{' '}
        when running locally, or in your host's environment variables), then
        rebuild. See the README for the full setup.
      </Typography>
    </Box>
  </Content>
);

export default SetupNeeded;
