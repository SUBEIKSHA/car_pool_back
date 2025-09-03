import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import { useEffect } from "react";
import { useState } from 'react';
import './api/Auth.css'
import './styles/Dashboard.css'
import { Navigate } from "react-router-dom";
import MyRides from "./pages/MyRides";
import AddRide from "./pages/AddRide";
import SearchRides from "./pages/SearchRides";
import Home from "./pages/Home";


function App() {
  const token = localStorage.getItem("token");

  // Protect dashboard and ride pages
  const PrivateRoute = ({ children }) => {
    return token ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-ride"
          element={
            <PrivateRoute>
              <AddRide />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-ride"
          element={
            <PrivateRoute>
              <SearchRides />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-rides"
          element={
            <PrivateRoute>
              <MyRides />
            </PrivateRoute>
          }
        />
        {/* <Route
          path="/bookings"
          element={
            <PrivateRoute>
              <Bookings />
            </PrivateRoute>
          }
        /> */}
      </Routes>
    </Router>
  );
}

export default App;