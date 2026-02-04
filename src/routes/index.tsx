import { createBrowserRouter } from 'react-router-dom';
import { App } from '@app/App';
import { HomePage } from '@routes/HomePage';
import { AboutPage } from '@routes/AboutPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
    ],
  },
]);

