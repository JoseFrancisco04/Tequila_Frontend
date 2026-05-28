import api from './api';

export const login = async (credentials) => {
  const response = await api.post('/distributors/login', credentials);
  return response.data;
};
