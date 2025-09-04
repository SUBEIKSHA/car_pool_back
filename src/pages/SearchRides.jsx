import React, { useState } from "react";

function SearchRides() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [date, setDate] = useState("");
  const [rides, setRides] = useState([]);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const handleSearch = async () => {
    try {
      const response = await fetch(
        `http://localhost:8081/api/rides/search?start=${start}&end=${end}&date=${date}`,
        {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }

      const data = await response.json();
      console.log("Fetched rides:", data); // debug
      setRides(data);
      setError("");
    } catch (err) {
      console.error("Failed to fetch rides:", err);
      setError("Failed to fetch rides. Please try again.");
      setRides([]);
    }
  };

  return (
    <div>
      <h1>Search Rides</h1>
      <input
        type="text"
        placeholder="Start"
        value={start}
        onChange={(e) => setStart(e.target.value)}
      />
      <input
        type="text"
        placeholder="End"
        value={end}
        onChange={(e) => setEnd(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>

      <div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {rides.length > 0 ? (
          rides.map((ride) => (
            <div key={ride.id}>
              {ride.origin} → {ride.destination} | Seats: {ride.availableSeats} | Active: {ride.active ? "Yes" : "No"}
            </div>
          ))
        ) : (
          !error && <p>No rides found</p>
        )}
      </div>
    </div>
  );
}

export default SearchRides;
