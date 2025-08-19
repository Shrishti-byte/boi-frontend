import React from "react";
import { Outlet, Link } from "react-router-dom";
import "./common.css";

export default function Layout() {
  return (
    <div className="layout-container">
      <div className="content">
        <Outlet /> {/* here child screen will load */}
      </div>
      <nav className="bottom-nav">
        <Link to="/home">🏠 Home</Link>
        <Link to="/my-account">👤 My Account</Link>
        <Link to="/mpassbook">📖 mPassbook</Link>
      </nav>
    </div>
  );
}