import { createMuiTheme } from '@material-ui/core/styles';

// Scratchpad: an engineering pad. Cool graph paper, graphite text, a blue
// pencil for actions, and highlighter marks as the one bit of colour that
// carries meaning (where you are, and the Work / Personal labels).
export const tokens = {
  paper: '#F6F7F2',
  grid: '#E4E8E0',
  sheet: '#FFFFFF',
  graphite: '#1F2328',
  pencil: '#5F6670',
  rule: '#D9DED6',
  blue: '#2B50C8',
  blueDark: '#1F3C9E',
  highlight: '#FFE45C',
  work: '#9BE3F2',
  personal: '#FFB3CF',
  danger: '#C2362B',
  font: "'Schibsted Grotesk', system-ui, -apple-system, 'Segoe UI', sans-serif"
};

/** A highlighter swipe behind text: slightly uneven, like a real marker. */
export const highlighter = color => ({
  backgroundImage: `linear-gradient(100deg, transparent 0.25em, ${color} 0.3em, ${color} calc(100% - 0.3em), transparent calc(100% - 0.2em))`,
  backgroundSize: '100% 0.72em',
  backgroundPosition: '0 75%',
  backgroundRepeat: 'no-repeat'
});

const theme = createMuiTheme({
  palette: {
    primary: { main: tokens.blue, dark: tokens.blueDark, contrastText: '#fff' },
    secondary: { main: tokens.graphite },
    error: { main: tokens.danger },
    text: { primary: tokens.graphite, secondary: tokens.pencil },
    divider: tokens.rule,
    background: { default: tokens.paper, paper: tokens.sheet }
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: tokens.font,
    fontSize: 15,
    h2: { fontSize: 40, fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.1 },
    h5: { fontSize: 24, fontWeight: 700, letterSpacing: '-0.015em', lineHeight: 1.2 },
    h6: { fontSize: 17, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.3 },
    subtitle1: { fontSize: 13, color: tokens.pencil },
    subtitle2: { fontSize: 15, fontWeight: 400, lineHeight: 1.6 },
    body1: { fontSize: 15, lineHeight: 1.6 },
    body2: { fontSize: 15, lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: 15, letterSpacing: 0 }
  },
  props: {
    MuiButton: { disableElevation: true },
    MuiTextField: { variant: 'outlined' },
    MuiPaper: { elevation: 0 }
  },
  overrides: {
    MuiCssBaseline: {
      '@global': {
        body: {
          backgroundColor: tokens.paper,
          // the pad's graph grid
          backgroundImage: `linear-gradient(${tokens.grid} 1px, transparent 1px), linear-gradient(90deg, ${tokens.grid} 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
          backgroundAttachment: 'fixed'
        },
        '::selection': { background: tokens.highlight, color: tokens.graphite },
        ':focus-visible': { outline: `2px solid ${tokens.blue}`, outlineOffset: 2 },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': { transition: 'none !important', animation: 'none !important' }
        }
      }
    },
    MuiButton: {
      root: { borderRadius: 6, padding: '8px 16px', minHeight: 40 },
      containedPrimary: { '&:hover': { backgroundColor: tokens.blueDark } },
      outlined: { borderColor: tokens.rule, backgroundColor: tokens.sheet, padding: '7px 15px' },
      sizeLarge: { padding: '10px 20px', fontSize: 15 },
      startIcon: { marginRight: 6 }
    },
    MuiIconButton: { root: { color: tokens.pencil } },
    MuiAppBar: {
      colorDefault: { backgroundColor: 'rgba(246,247,242,0.92)', color: tokens.graphite }
    },
    MuiPaper: { outlined: { borderColor: tokens.rule } },
    MuiOutlinedInput: {
      root: {
        backgroundColor: tokens.sheet,
        '&$focused $notchedOutline': { borderColor: tokens.blue, borderWidth: 2 }
      },
      notchedOutline: { borderColor: tokens.rule }
    },
    MuiInputLabel: { outlined: { color: tokens.pencil } },
    MuiMenu: { paper: { border: `1px solid ${tokens.rule}`, boxShadow: '0 8px 24px -12px rgba(31,35,40,0.35)' } },
    MuiMenuItem: { root: { fontSize: 15, minHeight: 40 } },
    MuiLink: { root: { color: tokens.blue } }
  }
});

export default theme;
