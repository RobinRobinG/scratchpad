import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Typography } from '@material-ui/core';

const useStyles = makeStyles(theme => ({
  root: {
    width: '100%',
    maxWidth: 720,
    margin: '0 auto',
    padding: '48px 20px 24px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
    [theme.breakpoints.down('xs')]: { paddingTop: 32 }
  },
  wide: { maxWidth: 1180 },
  title: { overflowWrap: 'anywhere' },
  actions: { display: 'flex', gap: '8px', flexWrap: 'wrap' }
}));

const PageHeader = ({ title, subTitle, wide, children }) => {
  const classes = useStyles();

  return (
    <header className={`${classes.root} ${wide ? classes.wide : ''}`}>
      <div>
        <Typography variant="h2" component="h1" className={classes.title}>
          {title}
        </Typography>
        {subTitle && (
          <Typography variant="subtitle1" component="p" style={{ marginTop: 6 }}>
            {subTitle}
          </Typography>
        )}
      </div>
      {children && <div className={classes.actions}>{children}</div>}
    </header>
  );
};

export default PageHeader;
