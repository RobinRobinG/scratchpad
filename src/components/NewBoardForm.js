import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Box, Button, Typography } from '@material-ui/core';
import Validate from './utility/FormValidation';
import Content from './Content';
import Input from './Input';
import SaveIcon from '@material-ui/icons/Save';
import { createBoard } from '../api';

const NewBoardForm = ({ auth }) => {
  let history = useHistory();

  const initialState = {
    title: ''
  };

  const initialErrors = {
    blankfield: ''
  };

  const [newEntry, setNewEntry] = useState(initialState);
  const [errors, setErrors] = useState(initialErrors);

  const handleAddBoardOnSubmit = async event => {
    event.preventDefault();
    setErrors(initialErrors);
    const error = Validate(newEntry);
    if (error) {
      return setErrors({ ...errors, ...error });
    }

    try {
      const board = await createBoard(newEntry.title);
      setNewEntry(initialState);
      return history.push(`/board/${board.id}`);
    } catch (error) {
      window.alert(`Couldn't create the board: ${error.message || error}`);
    }
  };

  const onAddBoardTitleChange = event => {
    setErrors(initialErrors);
    setNewEntry({ ...newEntry, title: event.target.value });
  };

  return (
    <Content>
      <form onSubmit={handleAddBoardOnSubmit}>
        <Box style={{ height: '2rem' }}>
          {errors && errors.blankfield && (
            <Typography variant="body1" color="error">
              {errors.blankfield.charAt(0).toUpperCase() +
                errors.blankfield.slice(1) +
                ' '}
              field cannot be blank.
            </Typography>
          )}
        </Box>
        <Box display="flex" flexDirection="column" alignItems="flex-end">
          <Input
            label="Title"
            type="text"
            value={newEntry.title}
            onChange={onAddBoardTitleChange}
          />
          <Button
            variant="contained"
            color="primary"
            size="large"
            type="submit"
            startIcon={<SaveIcon />}
          >
            Save
          </Button>
        </Box>
      </form>
    </Content>
  );
};

export default NewBoardForm;
