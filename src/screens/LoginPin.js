import React from "react";
import "../App.css";

export default function LoginPin({ pin, setPin, onLogin }) {
  return (
    <div className="login-pin">
      <h2>Enter PIN</h2>
      <input
        type="password"
        value={pin}
        placeholder="Enter 4-digit PIN"
        onChange={(e) => setPin(e.target.value)}
      />
      <button onClick={onLogin}>Login</button>
    </div>
  );
}
