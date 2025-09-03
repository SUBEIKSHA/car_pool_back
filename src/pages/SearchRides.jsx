import { useState } from "react";
import { searchRides } from "../api/ride.js";

export default function SearchRides() {
  const [form, setForm] = useState({ start: "", end: "", date: "" });
  const [results, setResults] = useState([]);
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const data = await searchRides(form);
      setResults(data);
      if (data.length === 0) setMessage("No rides found");
      else setMessage("");
    } catch (err) {
      setMessage(err.message || "Error searching rides");
    }
  };

  return (
    <div className="ride-container">
      <h2>Search Rides</h2>
      <form onSubmit={handleSearch}>
        <input type="text" name="start" placeholder="Start Location" value={form.start} onChange={handleChange} />
        <input type="text" name="end" placeholder="End Location" value={form.end} onChange={handleChange} />
        <input type="date" name="date" value={form.date} onChange={handleChange} />
        <button type="submit">Search</button>
      </form>
      {message && <p>{message}</p>}
      {results.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Start</th>
              <th>End</th>
              <th>Date</th>
              <th>Seats</th>
            </tr>
          </thead>
          <tbody>
            {results.map(r => (
              <tr key={r.id}>
                <td>{r.start}</td>
                <td>{r.end}</td>
                <td>{r.date}</td>
                <td>{r.seats}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
