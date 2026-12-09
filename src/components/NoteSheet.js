import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Typography } from '@material-ui/core';
import { tokens, highlighter } from '../theme';
import { labelColor } from './LabelMark';

const LINE = 28; // ruled-line spacing, also the body's line height

const useStyles = makeStyles(theme => ({
  wrap: { maxWidth: 760, margin: '0 auto', padding: '32px 20px 64px', width: '100%', flex: 1 },
  context: { marginBottom: 10 },
  sheet: {
    background: tokens.sheet,
    border: `1px solid ${tokens.rule}`,
    borderRadius: 8,
    padding: '28px 32px 20px',
    [theme.breakpoints.down('xs')]: { padding: '20px 18px 16px' }
  },
  title: {
    width: '100%',
    border: 0,
    outline: 'none',
    background: 'transparent',
    font: 'inherit',
    fontSize: 30,
    fontWeight: 700,
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    color: tokens.graphite,
    padding: '4px 0',
    '&::placeholder': { color: '#AEB4AC' }
  },
  labelRow: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', margin: '10px 0 14px' },
  labelHint: { marginRight: 4 },
  toggle: {
    font: 'inherit',
    fontSize: 14,
    fontWeight: 600,
    color: tokens.pencil,
    background: 'none',
    border: `1px dashed ${tokens.rule}`,
    borderRadius: 999,
    padding: '6px 12px',
    minHeight: 36,
    cursor: 'pointer',
    '&:hover': { color: tokens.graphite, borderColor: '#B9C0B6' }
  },
  toggleOn: { color: tokens.graphite, borderStyle: 'solid', borderColor: 'transparent' },
  body: {
    display: 'block',
    width: '100%',
    minHeight: LINE * 14,
    resize: 'vertical',
    border: 0,
    outline: 'none',
    font: 'inherit',
    fontSize: 16,
    lineHeight: `${LINE}px`,
    color: tokens.graphite,
    padding: '0 0 0 2px',
    // ruled paper: a faint blue line under every line of text
    backgroundColor: 'transparent',
    backgroundImage: `linear-gradient(transparent ${LINE - 1}px, #DCE5F3 ${LINE - 1}px)`,
    backgroundSize: `100% ${LINE}px`,
    backgroundAttachment: 'local',
    '&::placeholder': { color: '#AEB4AC' }
  },
  error: { margin: '4px 0 8px' },
  actions: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTop: `1px solid ${tokens.rule}`
  },
  spacer: { marginRight: 'auto' }
}));

const LABELS = ['Work', 'Personal'];

/**
 * The note editor: one sheet of paper with a title, label toggles and a ruled body.
 * `value` is { title, body, label }; changes come back through `onChange(patch)`.
 */
const NoteSheet = ({ value, onChange, onSubmit, error, context, leftAction, children }) => {
  const classes = useStyles();
  const toggle = name => {
    const has = value.label.includes(name);
    onChange({ label: has ? value.label.filter(l => l !== name) : [...value.label, name] });
  };

  return (
    <main className={classes.wrap}>
      {context && (
        <Typography variant="subtitle1" component="p" className={classes.context}>
          {context}
        </Typography>
      )}
      <form className={classes.sheet} onSubmit={onSubmit} noValidate>
        <input
          className={classes.title}
          aria-label="Title"
          placeholder="Title"
          value={value.title}
          maxLength={200}
          autoFocus={!value.title}
          onChange={e => onChange({ title: e.target.value })}
        />
        <div className={classes.labelRow} role="group" aria-label="Labels">
          <Typography variant="subtitle1" component="span" className={classes.labelHint}>
            Label
          </Typography>
          {LABELS.map(name => {
            const on = value.label.includes(name);
            return (
              <button
                key={name}
                type="button"
                aria-pressed={on}
                className={`${classes.toggle} ${on ? classes.toggleOn : ''}`}
                style={on ? { background: labelColor(name) } : undefined}
                onClick={() => toggle(name)}
              >
                {name}
              </button>
            );
          })}
        </div>
        <textarea
          className={classes.body}
          aria-label="Note"
          placeholder="Start writing…"
          value={value.body}
          onChange={e => onChange({ body: e.target.value })}
        />
        {error && (
          <Typography variant="body2" color="error" role="alert" className={classes.error}>
            {error}
          </Typography>
        )}
        <div className={classes.actions}>
          {leftAction && <span className={classes.spacer}>{leftAction}</span>}
          {children}
        </div>
      </form>
    </main>
  );
};

export { highlighter };
export default NoteSheet;
