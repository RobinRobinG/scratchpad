import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { Button } from '@material-ui/core';
import NoteSheet from './NoteSheet';
import { createNote, getBoard } from '../api';

export const noteError = ({ title, body }) =>
  !title.trim() ? 'Give the note a title before saving.' : !body.trim() ? 'Write something in the note before saving.' : null;

const NewForm = ({ auth }) => {
  const history = useHistory();
  const { boardId } = auth;
  const [note, setNote] = useState({ title: '', body: '', label: [] });
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [boardTitle, setBoardTitle] = useState(null);

  useEffect(() => {
    if (boardId) getBoard(boardId).then(b => b && setBoardTitle(b.title)).catch(() => {});
  }, [boardId]);

  const back = () => history.push(boardId ? `/board/${boardId}` : '/notes');

  const handleSubmit = async event => {
    event.preventDefault();
    const problem = noteError(note);
    if (problem) return setError(problem);
    setSaving(true);
    try {
      await createNote({ ...note, boardid: boardId });
      back();
    } catch (err) {
      setError(`Couldn't save the note: ${err.message || err}`);
      setSaving(false);
    }
  };

  return (
    <NoteSheet
      value={note}
      onChange={patch => {
        setError(null);
        setNote(current => ({ ...current, ...patch }));
      }}
      onSubmit={handleSubmit}
      error={error}
      context={boardId ? `New note on ${boardTitle ? `“${boardTitle}”` : 'this board'}` : 'New note'}
    >
      <Button variant="outlined" onClick={back}>Cancel</Button>
      <Button variant="contained" color="primary" type="submit" disabled={saving}>
        {saving ? 'Saving…' : 'Save note'}
      </Button>
    </NoteSheet>
  );
};

export default NewForm;
