import { ThemeProvider } from '@emotion/react';
import { Box, CssBaseline } from '@mui/material';
import React from 'react';
import { createHashRouter, RouterProvider } from 'react-router';
import { AppDashboard } from './pages/AppDashboard';
import { Capturer } from './pages/Capturer';
import { ConfigUpload } from './pages/ConfigUpload';
import { Distributor } from './pages/Distributor';
import { ErrorPage } from './pages/ErrorPage';
import { Management } from './pages/Management';
import { TemplateDashboard } from './pages/TemplateDashboard';
import { TemplateEditor } from './pages/TemplateEditor';
import { appTheme } from './theme/appTheme';

const router = createHashRouter([
  {
    path: '/',
    element: <AppDashboard />,
    errorElement: <ErrorPage />,
  },
  {
    path: '/management',
    element: <Management />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: 'distributor',
        element: <Distributor />,
      },
      {
        path: 'capturer',
        element: <Capturer />,
      },
      {
        path: 'configupload',
        element: <ConfigUpload />,
      },
    ],
  },
  {
    path: '/template',
    element: <TemplateDashboard />,
    errorElement: <ErrorPage />,
  },
  {
    path: '/template/:templateId',
    element: <TemplateEditor />,
    errorElement: <ErrorPage />,
  },
]);

export default function App() {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline enableColorScheme />
      <Box
        sx={{
          minHeight: 600,
          minWidth: 600,
          flexGrow: 1,
        }}
      >
        <RouterProvider router={router}></RouterProvider>
      </Box>
    </ThemeProvider>
  );
}
