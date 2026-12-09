import React, { useState, useEffect, Fragment } from 'react';
import { useParams, useHistory, Link as RouterLink } from 'react-router-dom';
import { Button, Link } from '@material-ui/core';
import AddIcon from '@material-ui/icons/Add';
import { format } from 'date-fns';
import LoadingSpinner from './LoadingSpinner';
import Content from './Content';
import NoteCard from './NoteCard';
import PageHeader from './PageHeader';
import { NoteWall, EmptySheet } from './NoteGrid';
import { getBoard, listBoardNotes, deleteBoard, deleteNote } from '../api';

const sortByDate = notes => [...notes].sort((a, b) => b.created - a.created);

const Board = ({ auth }) => {
  const history = useHistory();
  const { id } = useParams();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [board, setBoard] = useState(null);
  const { user, setBoardId } = auth;

  const addNote = () => {
    setBoardId(id);
    history.push('/');
  };

  const removeBoard = async () => {
    const n = notes.length;
    const msg = `Delete the board "${board.title}"${n ? ` and its ${n} note${n === 1 ? '' : 's'}` : ''}? This can't be undone.`;
    if (!window.confirm(msg)) return;
    try {
      await deleteBoard(board.id); // its notes are deleted with it
      history.push('/boards');
    } catch (error) {
      window.alert(`Couldn't delete the board: ${error.message || error}`);
    }
  };

  const handleDeleteNote = async noteId => {
    try {
      await deleteNote(noteId);
      setNotes(current => current.filter(note => note.id !== noteId));
    } catch (error) {
      window.alert(`Couldn't delete the note: ${error.message || error}`);
    }
  };

  useEffect(() => {
    getBoard(id)
      .then(found => (found ? setBoard(found) : history.replace('/boards')))
      .catch(() => history.replace('/boards'));
    listBoardNotes(id)
      .then(data => setNotes(sortByDate(data)))
      .catch(() => setNotes([]))
      .finally(() => setLoading(false));
  }, [id, history]);

  return (
    <Fragment>
      {board && (
        <PageHeader
          wide
          title={board.title}
          subTitle={
            <>
              <Link component={RouterLink} to="/boards">Boards</Link>
              {` / started ${format(new Date(board.timestamp), 'MMM d, yyyy')} / ${notes.length} note${notes.length === 1 ? '' : 's'}`}
            </>
          }
        >
          <Button variant="outlined" onClick={removeBoard}>Delete board</Button>
          <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={addNote}>
            Add note
          </Button>
        </PageHeader>
      )}
      <Content wide>
        {loading ? (
          <LoadingSpinner open />
        ) : notes.length === 0 ? (
          <EmptySheet
            title="This board is empty"
            text="Notes you add here stay on this board, apart from your main notes."
            action="Add a note"
            onAction={addNote}
          />
        ) : (
          <NoteWall>
            {notes.map(note => (
              <NoteCard note={note} key={note.id} user={user} handleDeleteNote={handleDeleteNote} />
            ))}
          </NoteWall>
        )}
      </Content>
    </Fragment>
  );
};

export default Board;
