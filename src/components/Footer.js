import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Typography } from '@material-ui/core';
import { tokens } from '../theme';

const useStyles = makeStyles({
  root: {
    borderTop: `1px solid ${tokens.rule}`,
    background: tokens.paper,
    padding: '20px',
    textAlign: 'center'
  }
});

function Footer() {
  const classes = useStyles();
  const year = new Date().getFullYear();

  return (
    <footer className={classes.root}>
      <Typography variant="subtitle1" component="p">
        Scratchpad © {year}
      </Typography>
    </footer>
  );
}

export default Footer;
