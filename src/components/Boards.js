import React, { useState, useEffect, Fragment } from 'react';
import { useHistory } from 'react-router-dom';
import Content from './Content';
import LoadingSpinner from './LoadingSpinner';
import { Card, CardHeader, IconButton, Box, Button } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { format } from 'date-fns';
import ArrowForwardIcon from '@material-ui/icons/ArrowForward';
import PageHeader from './PageHeader';
import { listBoards } from '../api';

const useStyles = makeStyles(theme => ({
  root: {
    margin: '1rem 0'
  },
  action: {
    margin: '.8rem .5rem .4rem'
  }
}));

const Boards = ({ auth }) => {
  let history = useHistory();
  const classes = useStyles();
  const [boards, setBoards] = useState([]);
  const [open, setOpen] = React.useState(true);

  const handleNewBoardOnClick = event => {
    history.push('/newboard');
  };

  useEffect(() => {
    const fetchBoards = async () => {
      try {
        setBoards(await listBoards());
      } catch (error) {
        console.log(`An error has occurred: ${error}`);
      }
      setOpen(false);
    };

    fetchBoards();
  }, []);

  return (
    <Fragment>
      <PageHeader title="Boards" subTitle="Create a board..." />
      <Content>
        <Box className={classes.root}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleNewBoardOnClick}
          >
            New board
          </Button>
        </Box>
        {boards && boards.length > 0 ? (
          boards.map((board, index) => {
            const { id, title, timestamp } = board;
            const date = format(new Date(timestamp), 'MMMM dd, yyyy h:mm aaaa');

            const handleOnClick = event => {
              event.preventDefault();
              history.push(`/board/${id}`);
            };

            function getHeaderAction() {
              return (
                <IconButton
                  aria-label="edit"
                  className={classes.action}
                  color="primary"
                  onClick={handleOnClick}
                >
                  <ArrowForwardIcon />
                </IconButton>
              );
            }

            return (
              <Card raised className={classes.root} key={index}>
                <CardHeader
                  title={title}
                  subheader={date}
                  action={getHeaderAction()}
                />
              </Card>
            );
          })
        ) : open ? (
          <LoadingSpinner open={open} />
        ) : (
          <p style={{ color: 'rgba(0,0,0,.54)' }}>No boards yet. A board groups related notes together.</p>
        )}
      </Content>
    </Fragment>
  );
};

export default Boards;
