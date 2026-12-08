import React, { useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { Box, Button, Link, Typography } from '@material-ui/core';
import Content from '../Content';
import Input from '../Input';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import Validate from '../utility/FormValidation';
import { supabase, toAppUser, asError } from '../../supabase';

const LogIn = ({ auth }) => {
  let history = useHistory();
  const location = useLocation();

  const initialState = {
    email: '',
    password: ''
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

    const { email, password } = formValues;
    const { setUser } = auth;
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });
    if (signInError) {
      return setErrors({ ...errors, auth: asError(signInError) });
    }
    setUser(toAppUser(data.user));
    const from = location.state && location.state.from;
    return history.push(from ? from.pathname : '/notes');
  };

  const emailOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, email: event.target.value });
  };

  const passwordOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, password: event.target.value });
  };

  return (
    <Content>
      <form onSubmit={handleSubmit}>
        <Box display="flex" flexDirection="column" alignItems="flex-start">
          <Typography variant="h5" gutterBottom>
            Login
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
          <Input
            label="Password"
            type="password"
            value={formValues.password}
            onChange={passwordOnChange}
          />
          <Typography gutterBottom>
            <Link href="/register">Don't have an account?</Link>
          </Typography>
          <Typography gutterBottom>
            <Link href="/forgotpassword">Forgot password?</Link>
          </Typography>
          <Box alignSelf="flex-end">
            <Button
              variant="contained"
              color="primary"
              size="large"
              type="submit"
              startIcon={<AccountCircleIcon />}
            >
              Log In
            </Button>
          </Box>
        </Box>
      </form>
    </Content>
  );
};

export default LogIn;
