import React, { useState } from "react";
import logo from "../assets/Liquir-removebg-preview.png";
import "./styles/Login.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reset link sent to:", email);
    setEmail("");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        
          <img src={logo} alt="LiquorLimit Logo" className="logo" />
        <p className="sub-text"><>Reset your password</></p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="login-button">Send Reset Link</button>
        </form>
        </div>
      </div>
   
  );
};

export default ForgotPassword;