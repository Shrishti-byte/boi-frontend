import React from "react";
import "../App.css";

export default function EnterMobile({ mobile, setMobile, onNext }) {
  return (
    <div className="enter-mobile">
      <h2>Enter Mobile</h2>
      <input
        type="text"
        value={mobile}
        placeholder="Enter Mobile Number"
        onChange={(e) => setMobile(e.target.value)}
      />
      <button onClick={onNext}>Next</button>
    </div>
  );
}
