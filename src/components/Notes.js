import React, { useState, useEffect, Fragment } from 'react';
import Content from './Content';
import NoteCard from './NoteCard';
import PageHeader from './PageHeader';
import Chips from './Chips';
import LoadingSpinner from './LoadingSpinner';
import { Typography } from '@material-ui/core';
import { listNotes, deleteNote } from '../api';

function sortByDate(notes) {
  return notes.sort((a, b) => b.created - a.created);
}

const Notes = ({ auth }) => {
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [open, setOpen] = React.useState(true);
  const [loadError, setLoadError] = useState(null);
  const { user } = auth;

  const chipsOnClick = (event, tag) => {
    event.preventDefault();

    if (tag === 'All') {
      setFilteredNotes(notes);
    } else {
      setFilteredNotes([...notes].filter(note => note.label.includes(tag)));
    }
  };

  const handleDeleteNote = async (id, event) => {
    event.preventDefault();
    try {
      await deleteNote(id);
      const updatedNotes = [...notes].filter(note => note.id !== id);
      const sortedNotes = sortByDate(updatedNotes);
      setNotes(sortedNotes);
      setFilteredNotes(sortedNotes);
    } catch (error) {
      console.log(`An error has occurred: ${error}`);
    }
  };

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const sortedNotes = sortByDate(await listNotes());
        setNotes(sortedNotes);
        setFilteredNotes(sortedNotes);
        setOpen(false);
      } catch (error) {
        setLoadError(error.message || String(error));
        setOpen(false);
      }
    };

    fetchNotes();
  }, []);

  const tags = ['All', 'Work', 'Personal'];

  return (
    <Fragment>
      <PageHeader title="Notes" subTitle="Add a note!" />
      <Content>
        <Chips tags={tags} handleClick={chipsOnClick} />
        {filteredNotes && notes.length > 0 ? (
          filteredNotes.map(note => (
            <NoteCard
              note={note}
              key={note.id}
              handleDeleteNote={handleDeleteNote}
              user={user}
            />
          ))
        ) : open ? (
          <LoadingSpinner open={open} />
        ) : (
          <Typography variant="body1" color={loadError ? 'error' : 'textSecondary'} style={{ marginTop: '1rem' }}>
            {loadError ? `Couldn't load your notes: ${loadError}` : 'No notes yet. Use "New note" to write your first one.'}
          </Typography>
        )}
      </Content>
    </Fragment>
  );
};

export default Notes;
