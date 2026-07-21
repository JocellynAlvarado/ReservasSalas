import api from './api';

export async function login(usuario, password) {
  const response = await api.post('/Auth/login', {
    usuario,
    password,
  });

  return response.data;
}