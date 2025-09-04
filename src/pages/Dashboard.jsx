import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">🚗 CarPool</div>
        <nav className="nav-links">
          <a href="#" className="active">Dashboard</a>
          <a href="#">My Profile</a>
          <a href="#">Settings</a>
          <a
            href="#"
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
          >
            Logout
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="dashboard-header">
          <h1>Welcome to CarPool 👋</h1>
        </header>

        {/* Feature Cards */}
        <section className="cards-grid">
          <div className="card" onClick={() => navigate("/create-ride")}>
            🚗 Create Ride
          </div>
          <div className="card" onClick={() => navigate("/active-rides")}>
            📋 Active Rides
          </div>
          <div className="card" onClick={() => navigate("/search-ride")}>🔍 Search Rides</div>
          <div className="card">🎟️ Book a Ride</div>
          <div className="card">🧾 My Bookings</div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
