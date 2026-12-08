import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Box, Button, Link, Typography } from '@material-ui/core';
import Content from '../Content';
import Input from '../Input';
import Validate from '../utility/FormValidation';
import { supabase, asError } from '../../supabase';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';

// Opened from the "reset your password" email. Supabase signs the visitor in
// from that link, so here they only need to choose a new password.
const ResetPassword = ({ auth }) => {
  let history = useHistory();

  const initialState = { newpassword: '', confirmpassword: '' };
  const initialErrors = { auth: null, blankfield: '', passwordmatch: false };

  const [formValues, setFormValues] = useState(initialState);
  const [errors, setErrors] = useState(initialErrors);

  const handleSubmit = async event => {
    event.preventDefault();
    setErrors(initialErrors);
    const error = Validate(formValues);
    if (error) {
      return setErrors({ ...errors, ...error });
    }
    const { error: updateError } = await supabase.auth.updateUser({
      password: formValues.newpassword
    });
    if (updateError) {
      return setErrors({ ...errors, auth: asError(updateError) });
    }
    return history.push('/changepasswordconfirmation');
  };

  const onChange = field => event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, [field]: event.target.value });
  };

  if (!auth.isAuthenticated) {
    return (
      <Content>
        <Box display="flex" flexDirection="column" alignItems="flex-start">
          <Typography variant="h5" gutterBottom>
            Set new password
          </Typography>
          <Typography variant="subtitle2" gutterBottom>
            Open the link from your password reset email to get here. If the
            link has expired, <Link href="/forgotpassword">request a new one</Link>.
          </Typography>
        </Box>
      </Content>
    );
  }

  return (
    <Content>
      <form onSubmit={handleSubmit}>
        <Box display="flex" flexDirection="column" alignItems="flex-start">
          <Typography variant="h5" gutterBottom>
            Set new password
          </Typography>
          <Box style={{ height: '2rem' }}>
            {errors.blankfield && (
              <Typography variant="body1" color="error">
                Please fill in both password fields.
              </Typography>
            )}
            {errors.passwordmatch === true && (
              <Typography variant="body1" color="error">
                The new password and the confirm password do not match.
              </Typography>
            )}
            {errors.auth && (
              <Typography variant="body1" color="error">
                {errors.auth.message}
              </Typography>
            )}
          </Box>
          <Input
            label="New Password"
            type="password"
            id="newpassword"
            value={formValues.newpassword}
            onChange={onChange('newpassword')}
          />
          <Input
            label="Confirm Password"
            type="password"
            id="confirmpassword"
            value={formValues.confirmpassword}
            onChange={onChange('confirmpassword')}
          />
          <Box alignSelf="flex-end">
            <Button
              variant="contained"
              color="primary"
              size="large"
              type="submit"
              startIcon={<AccountCircleIcon />}
            >
              Save password
            </Button>
          </Box>
        </Box>
      </form>
    </Content>
  );
};

export default ResetPassword;
