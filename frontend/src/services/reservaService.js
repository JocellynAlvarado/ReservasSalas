import api from './api';

export const obtenerReservas = async () => {
    const response = await api.get('/reservas');
    return response.data;
}