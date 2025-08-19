import React from "react";
import { useNavigate } from "react-router-dom";
import "../screens/common.css";

function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/home"); // go to home page after login
  };

  return (
    <div className="login">
      <h2>Welcome to BOI Mobile Banking</h2>
      <input type="text" placeholder="Enter Mobile Number" />
      <input type="password" placeholder="Enter PIN" />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default LoginPage;
