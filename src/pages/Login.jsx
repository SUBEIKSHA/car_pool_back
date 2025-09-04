import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";
import "../api/Auth.css";

function Login({ onClose, switchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("http://localhost:8081/api/users/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: { "Content-Type": "application/json" },
    });

    let data;
    try {
      data = await res.json(); // try to parse JSON
    } catch {
      data = null; // if backend didn't send JSON
    }

    if (res.ok && data?.token) {
      localStorage.setItem("token", data.token);
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }
      window.location.href = "/dashboard";
    } else {
      alert(data?.message || "Login failed");
    }
  } catch (err) {
    alert("Something went wrong! Check console.");
    console.error("Login error:", err);
  }
};


  return (
    <div className="form_container active">
      <i className="uil uil-times form_close" onClick={onClose}></i>
      <form className="form" onSubmit={handleLogin}>
        <h2>Login</h2>
        <div className="input_box">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input_box">
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button className="button" type="submit">Login</button>
        <div className="login_register">
          <p>
            Don't have an account?{" "}
            <a href="#" onClick={switchToRegister}>Register</a>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
