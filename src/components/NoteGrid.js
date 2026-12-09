import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Button, Typography } from '@material-ui/core';
import { tokens } from '../theme';

// Notes laid out like sheets pinned to a wall: CSS columns, so short and
// long notes pack together instead of sitting in equal boxes.
const useStyles = makeStyles({
  wall: { columnWidth: 300, columnGap: 16 },
  empty: {
    border: `1.5px dashed #C3CAC0`,
    borderRadius: 8,
    padding: '40px 24px',
    textAlign: 'center',
    background: 'rgba(255,255,255,0.6)'
  }
});

export const NoteWall = ({ children }) => <div className={useStyles().wall}>{children}</div>;

export const EmptySheet = ({ title, text, action, onAction, error }) => {
  const classes = useStyles();
  return (
    <div className={classes.empty} role={error ? 'alert' : undefined}>
      <Typography variant="h6" component="p" style={error ? { color: tokens.danger } : undefined}>
        {title}
      </Typography>
      {text && (
        <Typography variant="body2" color="textSecondary" style={{ marginTop: 4 }}>
          {text}
        </Typography>
      )}
      {action && (
        <Button variant="contained" color="primary" onClick={onAction} style={{ marginTop: 16 }}>
          {action}
        </Button>
      )}
    </div>
  );
};
