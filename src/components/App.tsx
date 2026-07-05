// libraries
import type { FC } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
// constants
import { ROUTES_CONFIG } from 'constants/routes/config';

const router = createBrowserRouter(ROUTES_CONFIG);

const App: FC = () => (
  <RouterProvider router={router} />
);

export default App;
