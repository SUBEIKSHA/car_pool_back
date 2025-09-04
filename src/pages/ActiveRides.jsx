import React, { useEffect, useState } from "react";
import { getActiveRides } from "../services/rideService";

function ActiveRides() {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const data = await getActiveRides();
        setRides(data);
      } catch (err) {
        console.error("Error fetching rides:", err);
      }
    };
    fetchRides();
  }, []);

  return (
    <div className="page-container">
      <h2>Active Rides</h2>
      {rides.length === 0 ? (
        <p>No active rides available</p>
      ) : (
        <ul>
          {rides.map((ride) => (
            <li key={ride.id}>
              <strong>{ride.origin} → {ride.destination}</strong> | Seats: {ride.availableSeats}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ActiveRides;
