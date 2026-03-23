import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe } from '@/service/api/auth-api';
import useAuth from '@/hooks/useAuth';

interface UserProfile {
  id: number;
  email: string;
  pointBalance: number;
}

export const useMyPage = () => {
  const navigate = useNavigate();
  const { removeToken, user, setUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(user as UserProfile | null);
  const [loading, setLoading] = useState(!user);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getMe();
        setProfile(data);
        setUser(data);
      } catch (err: any) {
        setError('사용자 정보를 불러올 수 없습니다.');
        if (err.response?.status === 401 || err.response?.status === 403) {
          removeToken();
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [removeToken, setUser]);

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return {
    profile,
    loading,
    error,
    handleLogout
  };
};
