import React from 'react';
import { TextField } from '@material-ui/core';

const AUTOCOMPLETE = { email: 'email', password: 'current-password' };

const InputField = ({ value, onChange, label, type, id, autoComplete }) => (
  <TextField
    fullWidth
    margin="normal"
    variant="outlined"
    id={id || label.toLowerCase().replace(/\s+/g, '-')}
    label={label}
    type={type}
    value={value}
    onChange={onChange}
    autoComplete={autoComplete || AUTOCOMPLETE[type]}
  />
);

export default InputField;
