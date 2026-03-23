import { useCallback } from 'react';
import { useAuthStore } from '@/store/authStore';

const useAuth = () => {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const setToken = useAuthStore((state) => state.setToken);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  const saveToken = useCallback((newToken: string) => {
    setToken(newToken);
  }, [setToken]);

  const removeToken = useCallback(() => {
    logout();
  }, [logout]);

  return {
    token,
    user,
    setUser,
    saveToken,
    removeToken,
    isAuthenticated: !!token,
  };
};

export default useAuth;
