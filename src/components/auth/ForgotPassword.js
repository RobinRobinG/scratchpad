import React, { useState } from 'react';
import { Box, Button, Typography } from '@material-ui/core';
import Content from '../Content';
import Input from '../Input';
import Validate from '../utility/FormValidation';
import { supabase, asError } from '../../supabase';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';

const ForgotPassword = ({ auth }) => {
  const [sent, setSent] = useState(false);

  const initialState = {
    email: ''
  };

  const initialErrors = {
    auth: null,
    blankfield: ''
  };

  const [formValues, setFormValues] = useState(initialState);
  const [errors, setErrors] = useState(initialErrors);

  const handleSubmit = async event => {
    event.preventDefault();
    setErrors(initialErrors);

    const error = Validate(formValues);
    if (error) {
      return setErrors({ ...errors, ...error });
    }

    const { email } = formValues;
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      { redirectTo: `${window.location.origin}/resetpassword` }
    );
    if (resetError) {
      return setErrors({ ...errors, auth: asError(resetError) });
    }
    return setSent(true);
  };

  const emailOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, email: event.target.value });
  };

  if (sent) {
    return (
      <Content>
        <Box display="flex" flexDirection="column" alignItems="flex-start">
          <Typography variant="h5" gutterBottom>
            Check your email
          </Typography>
          <Typography variant="subtitle2" gutterBottom>
            If an account exists for {formValues.email}, we've sent it a link to
            set a new password.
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
            Forgot your password?
          </Typography>
          <Typography variant="subtitle2" gutterBottom>
            Please enter the email address associated with your account and
            we'll email you a password reset link.
          </Typography>
          <Box style={{ height: '2rem' }}>
            {errors && errors.blankfield && (
              <Typography variant="body1" color="error">
                {errors.blankfield.charAt(0).toUpperCase() +
                  errors.blankfield.slice(1) +
                  ' '}
                field cannot be blank.
              </Typography>
            )}
            {errors && errors.auth && (
              <Typography variant="body1" color="error">
                {errors.auth.message}
              </Typography>
            )}
          </Box>
          <Input
            label="Email"
            type="email"
            id="email"
            value={formValues.email}
            onChange={emailOnChange}
          />
          <Box alignSelf="flex-end">
            <Button
              variant="contained"
              color="primary"
              size="large"
              type="submit"
              startIcon={<AccountCircleIcon />}
            >
              Submit
            </Button>
          </Box>
        </Box>
      </form>
    </Content>
  );
};

export default ForgotPassword;
