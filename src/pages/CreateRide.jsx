import React, { useEffect, useState } from "react";
import { createRide } from "../services/rideService";

function CreateRide() {
  const [ride, setRide] = useState({
    origin: "",
    destination: "",
    rideTime: "",
    availableSeats: 1,
  });

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // fallback: fetch logged-in user info if not in localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!user && token) {
      fetch("http://localhost:8081/api/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((me) => {
          if (me?.id) {
            localStorage.setItem("user", JSON.stringify(me));
            setUser(me);
          }
        })
        .catch(() => {});
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.id) {
      alert("User info missing. Please re-login.");
      return;
    }

    const payload = {
      origin: ride.origin.trim(),
      destination: ride.destination.trim(),
      rideTime: new Date(ride.rideTime).toISOString(),
      availableSeats: Number(ride.availableSeats),
      driverId: user.id, // use the correct logged-in user ID
    };

    try {
      await createRide(payload);
      alert("Ride created successfully ✅");
      setRide({ origin: "", destination: "", rideTime: "", availableSeats: 1 });
    } catch (err) {
      alert("Error: " + (err.message || err));
    }
  };

  return (
    <div className="page-container">
      <h2>Create Ride</h2>
      <form onSubmit={handleSubmit} className="ride-form">
        <input
          type="text"
          placeholder="Origin"
          value={ride.origin}
          onChange={(e) => setRide({ ...ride, origin: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Destination"
          value={ride.destination}
          onChange={(e) => setRide({ ...ride, destination: e.target.value })}
          required
        />
        <input
          type="datetime-local"
          value={ride.rideTime}
          onChange={(e) => setRide({ ...ride, rideTime: e.target.value })}
          required
        />
        <input
          type="number"
          min="1"
          value={ride.availableSeats}
          onChange={(e) =>
            setRide({ ...ride, availableSeats: e.target.value })
          }
        />
        <button type="submit" disabled={!user?.id}>
          {user?.id ? "Create" : "Loading user..."}
        </button>
      </form>
    </div>
  );
}

export default CreateRide;
