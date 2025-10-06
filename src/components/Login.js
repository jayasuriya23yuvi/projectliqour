import React, { useState } from "react";
import logo from "../assets/Liquir-removebg-preview.png"; // 👈 import logo
import "./styles/Login.css"; // 👈 Add this
import { Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";



const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
   const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
      
    console.log(email, password);
     setEmail("");
    setPassword("");
  };

  return (
    <div className="login-container">
      <div className="login-card">
      
   <img src={logo} alt="LiquorLimit Logo" className="logo" />
        <p className="sub-text">Login to Your Account</p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            className="login-input"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder=  "Enter your password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-button" onClick={()=>{navigate("/Home");}}> <b> Login </b> </button>
        </form>
        <div className="login-links">
  <Link to="/Register" className="login-link">Create new account</Link>
  <Link to="/forgot-password" className="login-link">Forgot Password?</Link>
</div>
        
      </div>
    </div>
  );
};

export default Login;
