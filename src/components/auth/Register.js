import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Box, Button, Link, Typography } from '@material-ui/core';
import Content from '../Content';
import Input from '../Input';
import Validate from '../utility/FormValidation';
import { supabase, toAppUser, asError } from '../../supabase';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';

const Register = ({ auth }) => {
  let history = useHistory();

  const initialState = {
    username: '',
    email: '',
    password: '',
    confirmpassword: ''
  };

  const initialErrors = {
    auth: null,
    blankfield: '',
    passwordmatch: false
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

    const { username, email, password } = formValues;
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { username: username.trim() },
        emailRedirectTo: `${window.location.origin}/login`
      }
    });
    if (signUpError) {
      return setErrors({ ...errors, auth: asError(signUpError) });
    }
    // With email confirmation turned off in Supabase you're signed in at once.
    if (data.session) {
      auth.setUser(toAppUser(data.user));
      return history.push('/');
    }
    return history.push('/welcome');
  };

  const usernameOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, username: event.target.value });
  };

  const emailOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, email: event.target.value });
  };

  const passwordOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, password: event.target.value });
  };

  const confirmPasswordOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, confirmpassword: event.target.value });
  };

  return (
    <Content>
      <form onSubmit={handleSubmit}>
        <Box display="flex" flexDirection="column" alignItems="flex-start">
          <Typography variant="h5" gutterBottom>
            Create an account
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
            {errors && errors.passwordmatch === true && (
              <Typography variant="body1" color="error">
                The new password and the confirm password do not match.
              </Typography>
            )}
          </Box>
          <Input
            label="Username"
            type="text"
            value={formValues.username}
            onChange={usernameOnChange}
          />
          <Input
            label="Email"
            type="email"
            value={formValues.email}
            onChange={emailOnChange}
          />
          <Input
            label="Password"
            type="password"
            value={formValues.password}
            onChange={passwordOnChange}
          />
          <Input
            label="Confirm Password"
            type="password"
            value={formValues.confirmpassword}
            onChange={confirmPasswordOnChange}
          />
          <Typography gutterBottom>
            <Link href="/login">Already have an account?</Link>
          </Typography>
          <Box alignSelf="flex-end">
            <Button
              variant="contained"
              color="primary"
              size="large"
              type="submit"
              startIcon={<AccountCircleIcon />}
            >
              Register
            </Button>
          </Box>
        </Box>
      </form>
    </Content>
  );
};

export default Register;
