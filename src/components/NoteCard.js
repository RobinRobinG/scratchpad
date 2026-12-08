import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { makeStyles } from '@material-ui/core/styles';
import { IconButton, Typography, Tooltip } from '@material-ui/core';
import EditOutlinedIcon from '@material-ui/icons/EditOutlined';
import DeleteOutlineIcon from '@material-ui/icons/DeleteOutline';
import { format, isThisYear } from 'date-fns';
import LabelMark from './LabelMark';
import { tokens } from '../theme';

const useStyles = makeStyles({
  root: {
    breakInside: 'avoid',
    display: 'inline-block', // keeps a sheet whole inside a CSS column
    width: '100%',
    marginBottom: 16,
    background: tokens.sheet,
    border: `1px solid ${tokens.rule}`,
    borderRadius: 6,
    padding: '18px 18px 8px',
    transition: 'border-color .15s',
    '&:hover, &:focus-within': { borderColor: '#B9C0B6' }
  },
  labels: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: 8 },
  title: {
    display: 'block',
    color: tokens.graphite,
    textDecoration: 'none',
    overflowWrap: 'anywhere',
    '&:hover': { textDecoration: 'underline', textDecorationThickness: 1, textUnderlineOffset: 3 }
  },
  body: {
    marginTop: 6,
    color: '#3B4148',
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere',
    display: '-webkit-box',
    WebkitLineClamp: 12,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  foot: {
    display: 'flex',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 6,
    borderTop: `1px dashed ${tokens.rule}`
  },
  date: { marginRight: 'auto' },
  icon: { padding: 8, '& svg': { fontSize: 20 } }
});

const formatDate = ms => {
  const d = new Date(ms);
  return format(d, isThisYear(d) ? 'MMM d, h:mm a' : 'MMM d, yyyy');
};

function NoteCard({ note, handleDeleteNote }) {
  const classes = useStyles();
  const { title, body, id, label, created } = note;

  const onDelete = event => {
    event.preventDefault();
    if (window.confirm(`Delete "${title}"? This can't be undone.`)) handleDeleteNote(id, event);
  };

  return (
    <article className={classes.root}>
      {label && label.length > 0 && (
        <div className={classes.labels}>
          {label.map(value => (
            <LabelMark key={value} value={value} />
          ))}
        </div>
      )}
      <Typography variant="h6" component="h2">
        <RouterLink to={`/edit/${id}`} className={classes.title}>
          {title}
        </RouterLink>
      </Typography>
      {body && (
        <Typography variant="body2" component="p" className={classes.body}>
          {body}
        </Typography>
      )}
      <div className={classes.foot}>
        <Typography variant="subtitle1" component="span" className={classes.date}>
          {formatDate(created)}
        </Typography>
        <Tooltip title="Edit">
          <IconButton component={RouterLink} to={`/edit/${id}`} className={classes.icon} aria-label={`Edit ${title}`}>
            <EditOutlinedIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton className={classes.icon} onClick={onDelete} aria-label={`Delete ${title}`}>
            <DeleteOutlineIcon />
          </IconButton>
        </Tooltip>
      </div>
    </article>
  );
}

export default NoteCard;
