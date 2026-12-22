import { createBrowserRouter } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/login/login';
import Dashboard from './layouts/Dashboard';
import NonAuth from './layouts/NoAuth';
import Root from './layouts/Root';
import UsersPage from './pages/Users/Users';
import RestaurantsPage from './pages/restaurants/Restaurants';
import RoleBasedProtectedRoute from './protectedRoutes/RoleBasedProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      {
        element: <Dashboard />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            element: <RoleBasedProtectedRoute allowedRoles={['admin']} />,
            children: [
              {
                path: 'users',
                element: <UsersPage />,
              },
            ],
          },
          {
            path: 'restaurants',
            element: <RestaurantsPage />,
          },
        ],
      },
      {
        path: '/auth',
        element: <NonAuth />,
        children: [
          {
            path: 'login',
            element: <LoginPage />,
          },
        ],
      },
    ],
  },
]);
