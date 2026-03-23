import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postLogin } from '@/service/api/auth-api';
import useAuth from '@/hooks/useAuth';

export const useLogin = () => {
  const navigate = useNavigate();
  const { saveToken } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('이메일과 비밀번호를 모두 입력해주세요.');
      return;
    }

    setIsLoading(true);

    try {
      const data = await postLogin({
        email,
        password,
      });

      const { accessToken } = data;
      if (accessToken) {
        saveToken(accessToken);
        navigate('/me'); // Navigate to My Page dashboard
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '이메일 또는 비밀번호가 일치하지 않습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    error,
    isLoading,
    handleSubmit
  };
};
