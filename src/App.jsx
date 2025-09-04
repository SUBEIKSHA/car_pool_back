import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import './api/Auth.css'
import './styles/Dashboard.css'
import { Navigate } from "react-router-dom";
import Home from "./pages/Home";
import CreateRide from "./pages/CreateRide";
import ActiveRides from "./pages/ActiveRides";
import SearchRides from "./pages/SearchRides";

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
    path="/create-ride"
    element={
      <PrivateRoute>
        <CreateRide />
      </PrivateRoute>
    }
  />
  <Route
    path="/active-rides"
    element={
      <PrivateRoute>
        <ActiveRides />
      </PrivateRoute>
    }
  />
  <Route
    path="/search-ride"
    element={
      <PrivateRoute>
        <SearchRides />
      </PrivateRoute>
    }
  />
</Routes>

    </Router>
  );
}

export default App;