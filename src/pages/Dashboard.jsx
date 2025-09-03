import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Card from '../components/Card';
// import carImg from '../assets/car.png';
// import rideImg from '../assets/ride.png';
// import bookingImg from '../assets/booking.png';
// import profileImg from '../assets/profile.png';
import '../styles/Dashboard.css';
import '../App.css';
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

import React, { useEffect, useState } from "react";

function Dashboard({ token }) {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Fetch user details with JWT
    const fetchData = async () => {
      const res = await fetch("http://localhost:8081/api/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setUserData(data);
    };
    fetchData();
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload(); // redirect to login
  };

  return (
    <div className="container">
      <div className="sidebar">
        <div className="logo">CarPool</div>
        <div className="nav-links">
          <a href="/dashboard">Dashboard</a>
          <a href="#">Add Ride</a>
          <a href="#">My Rides</a>
          <a href="#">Bookings</a>
          <a onClick={handleLogout} style={{ cursor: "pointer" }}>Logout</a>
        </div>
      </div>
      <div className="main-content">
        <div className="header">
          <h1>Welcome, {userData ? userData.name : "Loading..."}</h1>
        </div>
        <div className="cards-grid">
          <div className="card">Add Ride</div>
          <div className="card">My Rides</div>
          <div className="card">Bookings</div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
