import axios from 'axios';

const API_URL = 'http://localhost:5124/api/reservas';

export const obtenerReservas = async () => {

    const response = await axios.get(API_URL);

    return response.data;
}