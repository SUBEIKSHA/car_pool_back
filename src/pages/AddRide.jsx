import { useState } from "react";
import { createRide } from "../api/ride.js";

export default function AddRide() {
  const [form, setForm] = useState({
    start: "",
    end: "",
    date: "",
    seats: 1
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createRide(form);
      setMessage("Ride created successfully!");
      setForm({ start: "", end: "", date: "", seats: 1 });
    } catch (err) {
      setMessage(err.message || "Error creating ride");
    }
  };

  return (
    <div className="ride-container">
      <h2>Add Ride</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="start" placeholder="Start Location" value={form.start} onChange={handleChange} required />
        <input type="text" name="end" placeholder="End Location" value={form.end} onChange={handleChange} required />
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="number" name="seats" min="1" value={form.seats} onChange={handleChange} required />
        <button type="submit">Add Ride</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
