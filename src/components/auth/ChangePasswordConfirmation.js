import React from 'react';
import { Box, Typography } from '@material-ui/core';
import Content from '../Content';

const ChangePasswordConfirmation = () => {
  return (
    <Content sheet>
      <Box display="flex" flexDirection="column" alignItems="flex-start">
        <Typography variant="h5" gutterBottom>
          Change password
        </Typography>
        <Typography variant="subtitle2" gutterBottom>
          Your password is updated. Use the new one next time you log in.
        </Typography>
      </Box>
    </Content>
  );
};

export default ChangePasswordConfirmation;
