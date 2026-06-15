const API = "http://localhost:5124/api/recursos";

export async function getRecursos() {
  const res = await fetch(API);
  return res.json();
}

export async function createRecurso(data) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateRecurso(id, data) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteRecurso(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
}