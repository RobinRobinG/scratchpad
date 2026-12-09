import React, { useState, useEffect, Fragment } from 'react';
import { useHistory, Link as RouterLink } from 'react-router-dom';
import { Button, Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import AddIcon from '@material-ui/icons/Add';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import { format } from 'date-fns';
import Content from './Content';
import LoadingSpinner from './LoadingSpinner';
import PageHeader from './PageHeader';
import { EmptySheet } from './NoteGrid';
import { listBoards } from '../api';
import { tokens } from '../theme';

// Boards as an index: one ruled list, like the contents page of a pad.
const useStyles = makeStyles({
  list: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    background: tokens.sheet,
    border: `1px solid ${tokens.rule}`,
    borderRadius: 6
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 14px 16px 18px',
    color: tokens.graphite,
    textDecoration: 'none',
    borderTop: `1px solid ${tokens.rule}`,
    '$item:first-child &': { borderTop: 0 },
    '&:hover': { background: '#FAFBF8' },
    '&:hover $chev': { color: tokens.blue, transform: 'translateX(2px)' }
  },
  item: {},
  name: { flex: 1, overflowWrap: 'anywhere' },
  date: { whiteSpace: 'nowrap' },
  chev: { color: '#A3AAA1', transition: 'transform .15s, color .15s' }
});

const Boards = () => {
  const history = useHistory();
  const classes = useStyles();
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listBoards()
      .then(setBoards)
      .catch(() => setBoards([]))
      .finally(() => setLoading(false));
  }, []);

  const newBoard = () => history.push('/newboard');

  return (
    <Fragment>
      <PageHeader
        title="Boards"
        subTitle="Group related notes, one board per project or topic."
      >
        {boards.length > 0 && (
          <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={newBoard}>
            New board
          </Button>
        )}
      </PageHeader>
      <Content>
        {loading ? (
          <LoadingSpinner open />
        ) : boards.length === 0 ? (
          <EmptySheet
            title="No boards yet"
            text="A board keeps the notes for one project together."
            action="Create a board"
            onAction={newBoard}
          />
        ) : (
          <ul className={classes.list}>
            {boards.map(({ id, title, timestamp }) => (
              <li key={id} className={classes.item}>
                <RouterLink to={`/board/${id}`} className={classes.row}>
                  <Typography variant="h6" component="span" className={classes.name}>
                    {title}
                  </Typography>
                  <Typography variant="subtitle1" component="span" className={classes.date}>
                    {format(new Date(timestamp), 'MMM d, yyyy')}
                  </Typography>
                  <ChevronRightIcon className={classes.chev} />
                </RouterLink>
              </li>
            ))}
          </ul>
        )}
      </Content>
    </Fragment>
  );
};

export default Boards;
