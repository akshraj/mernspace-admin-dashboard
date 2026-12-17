import type { User } from '../store';

export const usePermission = () => {
  const allowedRoles = new Set(['admin', 'manager']);

  const _hasPermission = (user: User | null) => {
    if (user) {
      return allowedRoles.has(user.role);
    }
    return false;
  };

  return {
    isAllowed: _hasPermission,
  };
};
