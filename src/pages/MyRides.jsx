import { useEffect, useState } from "react";
import { getActiveRides, updateRide, deleteRide } from "../api/ride.js";

export default function MyRides() {
  const [rides, setRides] = useState([]);
  const [message, setMessage] = useState("");

  const loadRides = async () => {
    try {
      const data = await getActiveRides();
      setRides(data);
    } catch (err) {
      setMessage(err.message || "Failed to load rides");
    }
  };

  useEffect(() => { loadRides(); }, []);

  const handleDelete = async (id) => {
    try {
      await deleteRide(id);
      setRides(rides.filter(r => r.id !== id));
      setMessage("Ride deleted");
    } catch (err) {
      setMessage(err.message || "Error deleting ride");
    }
  };

  const handleUpdateSeats = async (ride, seats) => {
    try {
      const updatedRide = { ...ride, seats };
      await updateRide(ride.id, updatedRide);
      setMessage("Ride updated");
      loadRides();
    } catch (err) {
      setMessage(err.message || "Error updating ride");
    }
  };

  return (
    <div className="ride-container">
      <h2>My Rides</h2>
      {message && <p>{message}</p>}
      <table>
        <thead>
          <tr>
            <th>Start</th>
            <th>End</th>
            <th>Date</th>
            <th>Seats</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rides.map(ride => (
            <tr key={ride.id}>
              <td>{ride.start}</td>
              <td>{ride.end}</td>
              <td>{ride.date}</td>
              <td>
                <input type="number" min="1" value={ride.seats} onChange={(e) => handleUpdateSeats(ride, e.target.value)} />
              </td>
              <td>
                <button onClick={() => handleDelete(ride.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
