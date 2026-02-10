import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import './index.css';
import './i18n.ts';

const router = createRouter({ routeTree });
const theme = createTheme({ cssVariables: true, colorSchemes: { dark: true } });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme={true} />
        <RouterProvider router={router} />
      </ThemeProvider>
    </StrictMode>,
  );
}
