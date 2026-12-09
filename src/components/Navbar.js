import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { useLocation, useHistory, Link as RouterLink } from 'react-router-dom';
import { Menu, MenuItem, AppBar, Button, Toolbar, IconButton, Divider, Typography } from '@material-ui/core';
import AddIcon from '@material-ui/icons/Add';
import { supabase } from '../supabase';
import { tokens, highlighter } from '../theme';

const useStyles = makeStyles(theme => ({
  bar: {
    borderBottom: `1px solid ${tokens.rule}`,
    backdropFilter: 'blur(6px)'
  },
  toolbar: {
    width: '100%',
    maxWidth: 1180,
    margin: '0 auto',
    padding: '0 20px',
    minHeight: 60,
    gap: '4px'
  },
  wordmark: {
    fontWeight: 700,
    fontSize: 20,
    letterSpacing: '-0.02em',
    color: tokens.graphite,
    textDecoration: 'none',
    marginRight: 'auto',
    padding: '0 2px',
    ...highlighter(tokens.highlight)
  },
  link: {
    color: tokens.pencil,
    fontWeight: 600,
    padding: '6px 10px',
    minWidth: 0,
    '&:hover': { color: tokens.graphite, backgroundColor: 'transparent' }
  },
  active: {
    color: tokens.graphite,
    '& .MuiButton-label': highlighter(tokens.highlight)
  },
  newNote: {
    marginLeft: 8,
    [theme.breakpoints.down('xs')]: {
      minWidth: 40,
      padding: 8,
      '& .MuiButton-startIcon': { margin: 0 }
    }
  },
  newNoteText: { [theme.breakpoints.down('xs')]: { display: 'none' } },
  avatar: {
    marginLeft: 6,
    width: 36,
    height: 36,
    borderRadius: '50%',
    border: `1px solid ${tokens.rule}`,
    background: tokens.sheet,
    color: tokens.graphite,
    fontWeight: 700,
    fontSize: 15,
    padding: 0
  },
  menuHead: { padding: '8px 16px 10px', maxWidth: 260 },
  email: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }
}));

function Navbar({ auth }) {
  const classes = useStyles();
  const { pathname } = useLocation();
  const history = useHistory();
  const { isAuthenticated, user, setUser, setBoardId } = auth;
  const [anchorEl, setAnchorEl] = useState(null);

  const go = (path, clearBoard) => {
    if (clearBoard) setBoardId(null);
    setAnchorEl(null);
    history.push(path);
  };

  const handleLogOut = async () => {
    setAnchorEl(null);
    await supabase.auth.signOut();
    setUser(null);
    history.push('/login');
  };

  const isNotes = pathname === '/notes' || pathname.startsWith('/edit');
  const isBoards = pathname.startsWith('/board');

  return (
    <AppBar position="sticky" color="default" elevation={0} className={classes.bar}>
      <Toolbar className={classes.toolbar} disableGutters>
        <RouterLink to={isAuthenticated ? '/notes' : '/login'} className={classes.wordmark}>
          Scratchpad
        </RouterLink>

        {isAuthenticated ? (
          <>
            <Button
              className={`${classes.link} ${isNotes ? classes.active : ''}`}
              onClick={() => go('/notes')}
              aria-current={isNotes ? 'page' : undefined}
            >
              Notes
            </Button>
            <Button
              className={`${classes.link} ${isBoards ? classes.active : ''}`}
              onClick={() => go('/boards', true)}
              aria-current={isBoards ? 'page' : undefined}
            >
              Boards
            </Button>
            {pathname !== '/' && (
              <Button
                variant="contained"
                color="primary"
                className={classes.newNote}
                startIcon={<AddIcon />}
                onClick={() => go('/', true)}
                aria-label="New note"
              >
                <span className={classes.newNoteText}>New note</span>
              </Button>
            )}
            <IconButton
              className={classes.avatar}
              aria-label={`Account menu for ${user.username}`}
              aria-controls="account-menu"
              aria-haspopup="true"
              onClick={e => setAnchorEl(e.currentTarget)}
            >
              {user.username.charAt(0).toUpperCase()}
            </IconButton>
            <Menu
              id="account-menu"
              anchorEl={anchorEl}
              getContentAnchorEl={null}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
            >
              <div className={classes.menuHead}>
                <Typography variant="h6" component="p">{user.username}</Typography>
                <Typography variant="subtitle1" component="p" className={classes.email}>{user.email}</Typography>
              </div>
              <Divider />
              <MenuItem onClick={() => go('/changepassword')}>Change password</MenuItem>
              <MenuItem onClick={handleLogOut}>Log out</MenuItem>
            </Menu>
          </>
        ) : (
          <>
            {pathname !== '/login' && (
              <Button className={classes.link} onClick={() => go('/login')}>Log in</Button>
            )}
            {pathname !== '/register' && (
              <Button variant="contained" color="primary" onClick={() => go('/register')}>
                Sign up
              </Button>
            )}
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
