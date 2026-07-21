import api from "./api";

export const obtenerDashboard = async () => {
    const response = await api.get("/Dashboard");
    return response.data;
};

