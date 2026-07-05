// libraries
import type { RouteObject } from 'react-router-dom';
// components
import HowItWorksPage from 'components/how-it-works/Page';
import LandingPage from 'components/landing/Page';
import ProductsPage from 'components/products/Page';
import { ROUTES } from 'constants/routes';

export const ROUTES_CONFIG: RouteObject[] = [
  {
    path: ROUTES.home.path,
    element: <LandingPage />,
  },
  {
    path: ROUTES.howItWorks.path,
    element: <HowItWorksPage />,
  },
  {
    path: ROUTES.products.path,
    element: <ProductsPage />,
  },
  {
    path: ROUTES.product.path,
    element: null,
  },
];
