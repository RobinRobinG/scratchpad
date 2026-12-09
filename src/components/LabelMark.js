import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { tokens, highlighter } from '../theme';

export const LABEL_COLORS = { work: tokens.work, personal: tokens.personal };
export const labelColor = value => LABEL_COLORS[String(value).toLowerCase()] || tokens.highlight;

const useStyles = makeStyles({
  mark: {
    fontSize: 13,
    fontWeight: 600,
    color: tokens.graphite,
    padding: '0 3px',
    whiteSpace: 'nowrap'
  }
});

// A label drawn as a highlighter mark: cyan for Work, pink for Personal.
const LabelMark = ({ value }) => {
  const classes = useStyles();
  return (
    <span className={classes.mark} style={highlighter(labelColor(value))}>
      {value}
    </span>
  );
};

export default LabelMark;
