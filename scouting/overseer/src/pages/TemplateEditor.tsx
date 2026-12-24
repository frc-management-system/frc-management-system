import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { IconButton, Typography } from '@mui/material';
import React from 'react';
import { Link } from 'react-router';
import { Canvas } from '../components/Canvas';

export function TemplateEditor() {
  return (
    <>
      <IconButton
        size="large"
        edge="start"
        color="inherit"
        aria-label="menu"
        sx={{ mr: 2 }}
        component={Link}
        to="/template"
      >
        <ArrowBackIcon />
      </IconButton>

      <Typography variant="body1">I AM A TEMPLATE</Typography>
      <Canvas></Canvas>
    </>
  );
}
