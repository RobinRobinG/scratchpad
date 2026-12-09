import React, { useState, useEffect, Fragment } from 'react';
import { useHistory } from 'react-router-dom';
import Content from './Content';
import NoteCard from './NoteCard';
import PageHeader from './PageHeader';
import Chips from './Chips';
import LoadingSpinner from './LoadingSpinner';
import { NoteWall, EmptySheet } from './NoteGrid';
import { listNotes, deleteNote } from '../api';

const sortByDate = notes => [...notes].sort((a, b) => b.created - a.created);
const TAGS = ['All', 'Work', 'Personal'];

const Notes = ({ auth }) => {
  const history = useHistory();
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const { user, setBoardId } = auth;

  const handleDeleteNote = async id => {
    try {
      await deleteNote(id);
      setNotes(current => current.filter(note => note.id !== id));
    } catch (error) {
      window.alert(`Couldn't delete the note: ${error.message || error}`);
    }
  };

  useEffect(() => {
    listNotes()
      .then(data => setNotes(sortByDate(data)))
      .catch(error => setLoadError(error.message || String(error)))
      .finally(() => setLoading(false));
  }, []);

  const shown = filter === 'All' ? notes : notes.filter(note => note.label.includes(filter));
  const counts = {
    All: notes.length,
    Work: notes.filter(n => n.label.includes('Work')).length,
    Personal: notes.filter(n => n.label.includes('Personal')).length
  };
  const newNote = () => {
    setBoardId(null);
    history.push('/');
  };

  return (
    <Fragment>
      <PageHeader
        wide
        title="Notes"
        subTitle={loading ? '' : `${notes.length} note${notes.length === 1 ? '' : 's'}, newest first`}
      />
      <Content wide>
        {notes.length > 0 && (
          <Chips tags={TAGS} active={filter} counts={counts} handleClick={(e, tag) => setFilter(tag)} />
        )}
        {loading ? (
          <LoadingSpinner open />
        ) : loadError ? (
          <EmptySheet error title="Your notes didn't load" text={`${loadError}. Reload the page to try again.`} />
        ) : notes.length === 0 ? (
          <EmptySheet
            title="Nothing here yet"
            text="Notes you write show up here, newest first."
            action="Write a note"
            onAction={newNote}
          />
        ) : shown.length === 0 ? (
          <EmptySheet title={`No ${filter} notes`} text="Add the label when you write or edit a note." />
        ) : (
          <NoteWall>
            {shown.map(note => (
              <NoteCard note={note} key={note.id} handleDeleteNote={handleDeleteNote} user={user} />
            ))}
          </NoteWall>
        )}
      </Content>
    </Fragment>
  );
};

export default Notes;
