import React, { useState, useEffect } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { Button } from '@material-ui/core';
import { format } from 'date-fns';
import NoteSheet from './NoteSheet';
import LoadingSpinner from './LoadingSpinner';
import { noteError } from './NewForm';
import { getNote, updateNote, deleteNote } from '../api';
import { tokens } from '../theme';

const EditForm = () => {
  const history = useHistory();
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getNote(id)
      .then(found => (found ? setNote(found) : history.replace('/notes')))
      .catch(() => history.replace('/notes'));
  }, [id, history]);

  if (!note) return <LoadingSpinner open />;

  const back = () => history.push(note.boardid ? `/board/${note.boardid}` : '/notes');

  const handleSubmit = async event => {
    event.preventDefault();
    const problem = noteError(note);
    if (problem) return setError(problem);
    setSaving(true);
    try {
      await updateNote(id, note);
      back();
    } catch (err) {
      setError(`Couldn't save your changes: ${err.message || err}`);
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${note.title}"? This can't be undone.`)) return;
    try {
      await deleteNote(id);
      back();
    } catch (err) {
      setError(`Couldn't delete the note: ${err.message || err}`);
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
      context={`Last edited ${format(new Date(note.created), 'MMM d, yyyy, h:mm a')}`}
      leftAction={
        <Button onClick={handleDelete} style={{ color: tokens.danger }}>
          Delete
        </Button>
      }
    >
      <Button variant="outlined" onClick={back}>Cancel</Button>
      <Button variant="contained" color="primary" type="submit" disabled={saving}>
        {saving ? 'Saving…' : 'Save changes'}
      </Button>
    </NoteSheet>
  );
};

export default EditForm;
