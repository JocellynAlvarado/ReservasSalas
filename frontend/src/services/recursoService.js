import api from "./api";

export async function getRecursos() {
  const response = await api.get("/recursos");
  return response.data;
}

export async function createRecurso(data) {
  const response = await api.post("/recursos", data);
  return response.data;
}

export async function updateRecurso(id, data) {
  const response = await api.put(`/recursos/${id}`, data);
  return response.data;
}

export async function deleteRecurso(id) {
  await api.delete(`/recursos/${id}`);
}