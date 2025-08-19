import React from "react";
import "../screens/common.css";

function MyAccount() {
  return (
    <div className="section">
      <h2>My Account</h2>
      <div className="account-card">
        <h3>Savings Account</h3>
        <p>Account No: XXXX1234</p>
        <p>Balance: ₹25,340.50</p>
      </div>
      <div className="account-card">
        <h3>Current Account</h3>
        <p>Account No: XXXX5678</p>
        <p>Balance: ₹1,20,000.00</p>
      </div>
    </div>
  );
}

export default MyAccount;
