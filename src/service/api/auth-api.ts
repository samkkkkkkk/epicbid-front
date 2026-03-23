import apiClient from './client';

export type SignupRequestArgs = {
  email?: string;
  password?: string;
};

export type LoginRequestArgs = {
  email?: string;
  password?: string;
};

export const postSignup = async (data: SignupRequestArgs) => {
  const response = await apiClient.post('/api/v1/users/signup', data);
  return response.data;
};

export const postLogin = async (data: LoginRequestArgs) => {
  const response = await apiClient.post('/api/v1/users/login', data);
  return response.data;
};

export const getMe = async () => {
  const response = await apiClient.get('/api/v1/users/me');
  return response.data;
};
