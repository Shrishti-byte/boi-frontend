import React from "react";
import { Link } from "react-router-dom";
import "../screens/common.css";

function Home() {
  return (
    <div className="home">
      <h2>🏦 Welcome to BOI Dashboard</h2>

      <div className="card-container">
        <Link to="/my-account" className="card">My Account</Link>
        <Link to="/mpassbook" className="card">mPassbook</Link>
      </div>
    </div>
  );
}

export default Home;
