import React from "react";
import "./Login.css";
import { FaMobileAlt } from "react-icons/fa";

const Login = () => {
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        <div style={{ display: "flex", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Enter mobile no"
            className="login-input"
          />
          <FaMobileAlt style={{ marginLeft: "-35px", color: "gray" }} />
        </div>
        <button className="login-button">Login</button>
      </div>
    </div>
  );
};

export default Login;
