import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Box, Button, Typography } from '@material-ui/core';
import Validate from './utility/FormValidation';
import Content from './Content';
import Input from './Input';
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
    <Content sheet>
      <form onSubmit={handleAddBoardOnSubmit}>
        <Typography variant="h5" gutterBottom>
          New board
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Name the project or topic. You can add notes to it next.
        </Typography>
        <Box style={{ minHeight: '0.5rem' }} role="alert">
          {errors && errors.blankfield && (
            <Typography variant="body1" color="error">
              {errors.blankfield.charAt(0).toUpperCase() +
                errors.blankfield.slice(1) +
                ' '}
              field cannot be blank.
            </Typography>
          )}
        </Box>
        <Box display="flex" flexDirection="column" alignItems="stretch">
          <Input
            label="Board name"
            type="text"
            value={newEntry.title}
            onChange={onAddBoardTitleChange}
          />
          <Button
            variant="contained"
            color="primary"
            size="large"
              fullWidth
            type="submit"
          >
            Create board
          </Button>
        </Box>
      </form>
    </Content>
  );
};

export default NewBoardForm;
