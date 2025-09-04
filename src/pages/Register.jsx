import { useState } from "react";
import '../api/Auth.css'
function Register({ onClose, switchToLogin }) {
  // Step state
  const [step, setStep] = useState(1);

  // User info
  const [name, setName] = useState("");
  const [role, setRole] = useState("PASSENGER");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  // Password info
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleNext = (e) => {
    e.preventDefault();
    if (!name || !email || !phoneNumber) {
      alert("Please fill all fields before continuing");
      return;
    }
    setStep(2);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:8081/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          role,
          email,
          phoneNumber,   // 👈 backend expects phoneNumber
          password,
          confirmPassword,  // or ConfirmPassword if backend expects capital C
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Registration successful! Please login.");
        switchToLogin();
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (err) {
      alert("Something went wrong!");
      console.error(err);
    }
  };

  return (
    <div className="form_container active">
      <i className="uil uil-times form_close" onClick={onClose}></i>

      {step === 1 && (
        <form className="form" onSubmit={handleNext}>
          <h2>Register - Step 1</h2>

          <div className="input_box">
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              type="text"
              placeholder="Enter your phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
          </div>

          <div className="input_box">
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="DRIVER">Driver</option>
              <option value="PASSENGER">Passenger</option>
            </select>
          </div>

          <button className="button" type="submit">
            Next
          </button>
        </form>
      )}

      {step === 2 && (
        <form className="form" onSubmit={handleRegister}>
          <h2>Register - Step 2</h2>

          <div className="input_box">
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="input_box">
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button className="button" type="submit">
            Register
          </button>

          <div className="login_register">
            <p>
              Already have an account?{" "}
              <a href="#" onClick={switchToLogin}>
                Login
              </a>
            </p>
          </div>
        </form>
      )}
    </div>
  );
}

export default Register;
