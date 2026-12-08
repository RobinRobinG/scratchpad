import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect
} from 'react-router-dom';
import { Box } from '@material-ui/core';
import Navbar from './components/Navbar';
import NewForm from './components/NewForm';
import Notes from './components/Notes';
import EditForm from './components/EditForm';
import Footer from './components/Footer';
import Register from './components/auth/Register';
import LogIn from './components/auth/LogIn';
import ForgotPassword from './components/auth/ForgotPassword';
import ResetPassword from './components/auth/ResetPassword';
import ChangePassword from './components/auth/ChangePassword';
import ChangePasswordConfirmation from './components/auth/ChangePasswordConfirmation';
import Welcome from './components/auth/Welcome';
import SetupNeeded from './components/SetupNeeded';
import NewBoardForm from './components/NewBoardForm';
import Boards from './components/Boards';
import Board from './components/Board';
import { makeStyles } from '@material-ui/core/styles';
import Background from './assets/background.svg';
import { supabase, isConfigured, toAppUser } from './supabase';
import './App.css';

const useStyles = makeStyles({
  root: {
    flex: 1,
    background: `url(${Background})`,
    backgroundSize: '100% auto',
    backgroundPosition: 'center bottom',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'local',
    overflow: 'hidden'
  }
});

const App = () => {
  const classes = useStyles();
  const [user, setUser] = useState(null);
  const [isAuthenticating, setIsAuthenticating] = useState(isConfigured);
  const [boardId, setBoardId] = useState(null);

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => {
      setUser(toAppUser(data.session && data.session.user));
      setIsAuthenticating(false);
    });
    // Keeps the app in step with sign-in, sign-out, token refresh and
    // the password-recovery link from email.
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(toAppUser(session && session.user));
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const isAuthenticated = Boolean(user);
  const authProps = {
    isAuthenticated,
    user,
    setUser,
    boardId,
    setBoardId
  };

  // Pages that need a signed-in user; everyone else is sent to the login page.
  const privateRoute = (path, Component, exact = true) => (
    <Route
      exact={exact}
      path={path}
      render={props =>
        isAuthenticated ? (
          <Component {...props} auth={authProps} />
        ) : (
          <Redirect to={{ pathname: '/login', state: { from: props.location } }} />
        )
      }
    />
  );

  // Pages for signed-out visitors; signed-in users go to their notes.
  const publicRoute = (path, Component) => (
    <Route
      exact
      path={path}
      render={props =>
        isAuthenticated ? <Redirect to="/notes" /> : <Component {...props} auth={authProps} />
      }
    />
  );

  if (!isConfigured) {
    return <SetupNeeded />;
  }

  return (
    !isAuthenticating && (
      <Box
        display="flex"
        flexDirection="column"
        className={classes.root}
        style={{ minHeight: '100vh' }}
      >
        <Router>
          <Navbar auth={authProps} />
          <Switch>
            {privateRoute('/', NewForm)}
            {privateRoute('/notes', Notes)}
            {privateRoute('/edit/:id', EditForm, false)}
            {privateRoute('/newboard', NewBoardForm)}
            {privateRoute('/boards', Boards)}
            {privateRoute('/board/:id', Board, false)}
            {privateRoute('/changepassword', ChangePassword)}
            {publicRoute('/login', LogIn)}
            {publicRoute('/register', Register)}
            {publicRoute('/forgotpassword', ForgotPassword)}
            <Route exact path="/welcome" render={() => <Welcome />} />
            <Route
              exact
              path="/resetpassword"
              render={props => <ResetPassword {...props} auth={authProps} />}
            />
            <Route
              exact
              path="/changepasswordconfirmation"
              render={() => <ChangePasswordConfirmation />}
            />
            <Redirect from="*" to="/" />
          </Switch>
          <Footer />
        </Router>
      </Box>
    )
  );
};

export default App;
