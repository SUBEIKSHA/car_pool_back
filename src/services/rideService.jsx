// src/services/rideService.js
const API = "http://localhost:8081/api";

export async function createRide(payload) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/rides/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // if your endpoint is secured
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(t || "Failed to create ride");
  }
  return res.json();
}


export const getActiveRides = async () => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/active`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
};
