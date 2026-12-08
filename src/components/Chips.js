import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { tokens, highlighter } from '../theme';
import { labelColor } from './LabelMark';

// Filter for the notes wall: plain words; the chosen one gets its highlighter.
const useStyles = makeStyles({
  root: { display: 'flex', gap: '4px', flexWrap: 'wrap', margin: '0 0 20px -8px' },
  btn: {
    font: 'inherit',
    fontSize: 15,
    fontWeight: 600,
    color: tokens.pencil,
    background: 'none',
    border: 0,
    borderRadius: 6,
    padding: '8px 8px',
    minHeight: 40,
    cursor: 'pointer',
    '&:hover': { color: tokens.graphite }
  },
  on: { color: tokens.graphite },
  count: { fontWeight: 400, color: tokens.pencil, marginLeft: 6, fontVariantNumeric: 'tabular-nums' }
});

const Chips = ({ tags, active, counts = {}, handleClick }) => {
  const classes = useStyles();
  return (
    <div className={classes.root} role="group" aria-label="Filter notes by label">
      {tags.map(tag => {
        const on = tag === active;
        return (
          <button
            key={tag}
            type="button"
            className={`${classes.btn} ${on ? classes.on : ''}`}
            aria-pressed={on}
            onClick={event => handleClick(event, tag)}
          >
            <span style={on ? highlighter(tag === 'All' ? tokens.highlight : labelColor(tag)) : undefined}>{tag}</span>
            {counts[tag] !== undefined && <span className={classes.count}>{counts[tag]}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default Chips;
