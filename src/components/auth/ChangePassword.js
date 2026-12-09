import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Box, Button, Link, Typography } from '@material-ui/core';
import Content from '../Content';
import Input from '../Input';
import Validate from '../utility/FormValidation';
import { supabase, asError } from '../../supabase';

const ChangePassword = ({ auth }) => {
  let history = useHistory();

  const initialState = {
    oldpassword: '',
    newpassword: '',
    confirmpassword: ''
  };

  const initialErrors = {
    auth: null,
    blankfield: false,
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

    const { oldpassword, newpassword } = formValues;
    // Check the current password before changing it.
    const { error: checkError } = await supabase.auth.signInWithPassword({
      email: auth.user.email,
      password: oldpassword
    });
    if (checkError) {
      return setErrors({ ...errors, auth: { message: 'Your current password is incorrect.' } });
    }
    const { error: updateError } = await supabase.auth.updateUser({ password: newpassword });
    if (updateError) {
      return setErrors({ ...errors, auth: asError(updateError) });
    }
    return history.push('/changepasswordconfirmation');
  };

  const oldPasswordOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, oldpassword: event.target.value });
  };
  const newPasswordOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, newpassword: event.target.value });
  };
  const confirmPasswordOnChange = event => {
    setErrors(initialErrors);
    setFormValues({ ...formValues, confirmpassword: event.target.value });
  };

  return (
    <Content sheet>
      <form onSubmit={handleSubmit}>
        <Box display="flex" flexDirection="column" alignItems="flex-start">
          <Typography variant="h5" gutterBottom>
            Change password
          </Typography>
          <Box style={{ minHeight: '0.5rem' }} role="alert">
            {errors && errors.blankfield && (
              <Typography variant="body1" color="error">
                {errors.blankfield.charAt(0).toUpperCase() +
                  errors.blankfield.slice(1)}
                cannot be blank.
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
            label="Current password"
            type="password"
            id="oldpassword"
            value={formValues.oldpassword}
            onChange={oldPasswordOnChange}
          />
          <Input
            label="New password"
            type="password"
            value={formValues.newpassword}
            onChange={newPasswordOnChange}
          />
          <Input
            label="Confirm password"
            type="password"
            value={formValues.confirmpassword}
            onChange={confirmPasswordOnChange}
          />
          <Typography gutterBottom>
            <Link href="/forgotpassword">Forgot your password?</Link>
          </Typography>
          <Box alignSelf="stretch" mt={2}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              type="submit"
            >
              Change password
            </Button>
          </Box>
        </Box>
      </form>
    </Content>
  );
};

export default ChangePassword;
