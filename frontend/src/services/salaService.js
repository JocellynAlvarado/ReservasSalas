import api from "./api";

export async function getSalas() {
  const response = await api.get("/salas");
  return response.data;
}

export async function createSala(data) {
  const response = await api.post("/salas", data);
  return response.data;
}

export async function updateSala(id, data) {
  const response = await api.put(`/salas/${id}`, data);
  return response.data;
}

export async function deleteSala(id) {
  await api.delete(`/salas/${id}`);
}