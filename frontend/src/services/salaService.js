const API = "http://localhost:5124/api/salas";

export async function getSalas() {
  const response = await fetch(API);
  return await response.json();
}

export async function createSala(data) {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
}

export async function updateSala(id, data) {
  const response = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
}

export async function deleteSala(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
}