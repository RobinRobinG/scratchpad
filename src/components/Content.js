import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { tokens } from '../theme';

// Page body. `wide` for the notes wall, `sheet` for a single centred sheet
// of paper (sign-in pages, forms); default is a readable column.
const useStyles = makeStyles(theme => ({
  root: {
    flex: 1,
    width: '100%',
    margin: '0 auto',
    padding: '0 20px 64px',
    maxWidth: 720
  },
  wide: { maxWidth: 1180 },
  sheetWrap: { maxWidth: 480, paddingTop: 56 },
  sheet: {
    background: tokens.sheet,
    border: `1px solid ${tokens.rule}`,
    borderRadius: 8,
    padding: '32px 32px 28px',
    [theme.breakpoints.down('xs')]: { padding: '24px 20px 20px' }
  }
}));

const Content = ({ wide, sheet, children }) => {
  const classes = useStyles();
  if (sheet) {
    return (
      <main className={`${classes.root} ${classes.sheetWrap}`}>
        <div className={classes.sheet}>{children}</div>
      </main>
    );
  }
  return <main className={`${classes.root} ${wide ? classes.wide : ''}`}>{children}</main>;
};

export default Content;
