import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./styles/Login.css";
import logo from "../assets/Liquir-removebg-preview.png"; // 👈 import logo

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register:", { name, email, password });
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="login-container">
      <div className="login-card">
       <img src={logo} alt="LiquorLimit Logo" className="logo" />
        <p className="sub-text">Sign up to get started</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-button">Sign Up</button>
        </form>

        <div >
          <Link to="/" className="login-link">Already Have an account?</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
