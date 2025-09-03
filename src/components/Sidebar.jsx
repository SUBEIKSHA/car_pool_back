import React from 'react';
import '../styles/Dashboard.css';
import '../App.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">CarPool</div>
      <nav className="nav-links">
        <a href="#" className="active">Dashboard</a>
        <a href="#">My Rides</a>
        <a href="#">Bookings</a>
        <a href="#">Profile</a>
        <a href="#">Settings</a>
        <a href="#">Logout</a>
      </nav>
    </aside>
  );
};

export default Sidebar;
