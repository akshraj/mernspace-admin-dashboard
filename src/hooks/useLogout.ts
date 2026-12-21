import { useMutation } from '@tanstack/react-query';
import { logout } from '../http/api';
import { useAuthStore } from '../store';

export const useLogout = () => {
  const { logout: logoutFromStore } = useAuthStore();
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      logoutFromStore();
    },
  });
};
