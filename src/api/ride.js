const API_URL = "http://localhost:8081/api/rides";

const getToken = () => localStorage.getItem("token");

export const createRide = async (ride) => {
  const res = await fetch(`${API_URL}/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(ride)
  });
  if (!res.ok) throw await res.json();
  return res.json();
};

export const getActiveRides = async () => {
  const res = await fetch(`${API_URL}/active`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  if (!res.ok) throw await res.json();
  return res.json();
};

export const searchRides = async (params) => {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}/search?${query}`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  if (!res.ok) throw await res.json();
  return res.json();
};

export const updateRide = async (id, ride) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify(ride)
  });
  if (!res.ok) throw await res.json();
  return res.json();
};

export const deleteRide = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  if (!res.ok) throw await res.json();
  return res.json();
};
