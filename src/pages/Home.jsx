import React, { useState } from "react";
import "../styles/Home.css";
import Login from "./Login";
import Register from "./Register";

function Home() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const showAuthForm = showLogin || showRegister;

  return (
    <div className="home">
      <header className="header">
        <nav className="nav">
          <a href="/" className="nav_logo">CarPool</a>
          <div>
            <button className="button" onClick={() => setShowLogin(true)}>
              Login
            </button>
            <button className="button" onClick={() => setShowRegister(true)}>
              Register
            </button>
          </div>
        </nav>
      </header>

      {/* Homepage Content */}
      <div className={`home-container ${showAuthForm ? "hidden" : ""}`}>
        <h1>Welcome to CarPool App</h1>
        <p>Share rides, save costs, and travel smarter together.</p>
      </div>

      {/* Login form */}
      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          switchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {/* Register form */}
      {showRegister && (
        <Register
          onClose={() => setShowRegister(false)}
          switchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}
    </div>
  );
}

export default Home;
