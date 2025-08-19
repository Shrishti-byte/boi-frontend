import React from "react";
import SidebarLayout from "../components/SidebarLayout";
import "./common.css";

const Dashboard = () => {
  return (
    <SidebarLayout>
      <div className="dashboard">
        <h1 className="welcome-text">Welcome to BOI Dashboard 👋</h1>
        
        <div className="dashboard-sections">
          <div className="section-card">
            <h2>📘 mPassbook</h2>
            <p>Check your transactions, view statements and manage your passbook digitally.</p>
          </div>

          <div className="section-card">
            <h2>👤 My Account</h2>
            <p>View your account details, balances and personal information.</p>
          </div>
        </div>
      </div>
    </SidebarLayout>
  );
};

export default Dashboard;
