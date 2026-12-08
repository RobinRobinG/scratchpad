import React, { useState, useEffect, Fragment } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { Box, Button } from '@material-ui/core';
import LoadingSpinner from './LoadingSpinner';
import Content from './Content';
import NoteCard from './NoteCard';
import PageHeader from './PageHeader';
import { makeStyles } from '@material-ui/core/styles';
import { format } from 'date-fns';
import { getBoard, listBoardNotes, deleteBoard, deleteNote } from '../api';

const useStyles = makeStyles(theme => ({
  root: {
    '& > *': {
      marginRight: theme.spacing(1)
    }
  }
}));

function sortByDate(notes) {
  return notes.sort((a, b) => b.created - a.created);
}

const Board = ({ auth }) => {
  const classes = useStyles();
  let history = useHistory();
  let { id } = useParams();
  const [notes, setNotes] = useState([]);
  const [open, setOpen] = React.useState(true);
  const [board, setBoard] = useState([]);
  const { user, setBoardId } = auth;

  const handleAddNewOnClick = event => {
    event.preventDefault();
    setBoardId(id);
    history.push('/');
  };

  const handleDeleteOnClick = async event => {
    event.preventDefault();
    try {
      await deleteBoard(board[0].id); // its notes are deleted with it
      history.push('/boards');
    } catch (error) {
      window.alert(`Couldn't delete the board: ${error.message || error}`);
    }
  };

  const handleDeleteNote = async (id, event) => {
    event.preventDefault();
    try {
      await deleteNote(id);
      const updatedNotes = [...notes].filter(note => note.id !== id);
      setNotes(updatedNotes);
    } catch (error) {
      console.log(`An error has occurred: ${error}`);
    }
  };

  useEffect(() => {
    const fetchBoard = async () => {
      try {
        const found = await getBoard(id);
        if (!found) return history.replace('/boards');
        setBoard([found]);
      } catch (error) {
        console.log(`An error has occurred: ${error}`);
      }
    };

    const fetchNotes = async () => {
      try {
        const sortedNotes = sortByDate(await listBoardNotes(id));
        setNotes(sortedNotes);
      } catch (error) {
        console.log(`An error has occurred: ${error}`);
      }
      setOpen(false);
    };

    fetchBoard();
    fetchNotes();
  }, [id, history]);

  function renderPageHeader(board) {
    if (board.length <= 0) {
      return null;
    }
    const { title, timestamp } = board[0];
    const subTitle = format(new Date(timestamp), 'MMMM dd, yyyy h:mm aaaa');
    return <PageHeader title={title} subTitle={subTitle} />;
  }

  return (
    <Fragment>
      {renderPageHeader(board)}
      <Content>
        <Box className={classes.root}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleAddNewOnClick}
          >
            New note
          </Button>
          {board.length > 0 && (
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleDeleteOnClick}
            >
              Delete board
            </Button>
          )}
        </Box>
        {notes && notes.length > 0 ? (
          notes.map(note => (
            <NoteCard
              note={note}
              key={note.id}
              user={user}
              handleDeleteNote={handleDeleteNote}
            />
          ))
        ) : open ? (
          <LoadingSpinner open={open} />
        ) : (
          <p style={{ marginTop: '1rem', color: 'rgba(0,0,0,.54)' }}>No notes on this board yet.</p>
        )}
      </Content>
    </Fragment>
  );
};

export default Board;
