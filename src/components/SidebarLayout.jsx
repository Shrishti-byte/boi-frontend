import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import "../screens/common.css";

function SidebarLayout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="layout">
      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <h2 className="sidebar-title">BOI App</h2>
        <nav>
          <NavLink to="/home" className="nav-item">🏠 Home</NavLink>
          <NavLink to="/mpassbook" className="nav-item">📒 mPassbook</NavLink>
          <NavLink to="/my-account" className="nav-item">👤 My Account</NavLink>
        </nav>
      </div>

      {/* Content Area */}
      <div className="content">
        <header className="header">
          <button className="menu-btn" onClick={() => setIsOpen(!isOpen)}>
            ☰
          </button>
          <h1>Bank of India</h1>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default SidebarLayout;
