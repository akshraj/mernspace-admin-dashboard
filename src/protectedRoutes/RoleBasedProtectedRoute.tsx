import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store';

type RoleBasedProtectedRouteProps = {
  allowedRoles: string[];
};

export default function RoleBasedProtectedRoute({
  allowedRoles,
}: Readonly<RoleBasedProtectedRouteProps>) {
  const { user } = useAuthStore();

  if (!allowedRoles.includes(user?.role as string)) {
    return <Navigate to="/" replace={true} />;
  }

  return <Outlet />;
}
