import { useState, useCallback } from 'react';

const useAuth = () => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('accessToken'));

  const saveToken = useCallback((newToken: string) => {
    localStorage.setItem('accessToken', newToken);
    setToken(newToken);
  }, []);

  const removeToken = useCallback(() => {
    localStorage.removeItem('accessToken');
    setToken(null);
  }, []);

  return {
    token,
    saveToken,
    removeToken,
    isAuthenticated: !!token,
  };
};

export default useAuth;
