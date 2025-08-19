import React from "react";
import "../screens/common.css";

function Mpassbook() {
  const transactions = [
    { id: 1, date: "2025-08-15", type: "Credit", amount: "₹5,000", balance: "₹25,340" },
    { id: 2, date: "2025-08-14", type: "Debit", amount: "₹1,000", balance: "₹20,340" },
    { id: 3, date: "2025-08-13", type: "Credit", amount: "₹10,000", balance: "₹21,340" },
  ];

  return (
    <div className="section">
      <h2>mPassbook</h2>
      {transactions.map(txn => (
        <div key={txn.id} className="account-card">
          <p><strong>Date:</strong> {txn.date}</p>
          <p><strong>Type:</strong> {txn.type}</p>
          <p><strong>Amount:</strong> {txn.amount}</p>
          <p><strong>Balance:</strong> {txn.balance}</p>
        </div>
      ))}
    </div>
  );
}

export default Mpassbook;
