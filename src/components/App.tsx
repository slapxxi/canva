// libraries
import type { FC } from 'react';
import { createHashRouter, RouterProvider } from 'react-router-dom';
// constants
import { ROUTES_CONFIG } from 'constants/routes/config';

const router = createHashRouter(ROUTES_CONFIG);

const App: FC = () => <RouterProvider router={router} />;

export default App;
