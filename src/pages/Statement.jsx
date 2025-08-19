// pages/Statement.jsx
export default function Statement() {
  const data = [
    { date: "10-May-2023", particulars: "NEFT-ICICI", debit: 1300, balance: 1820 },
    { date: "10-May-2023", particulars: "ATM CARD Maintain Charge", debit: 177.00, balance: 1452.60 },
  ];

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-4">Statement</h2>
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-blue-200">
            <th className="p-2">Date</th>
            <th className="p-2">Particulars</th>
            <th className="p-2">Debit</th>
            <th className="p-2">Balance</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="border-t">
              <td className="p-2">{row.date}</td>
              <td className="p-2">{row.particulars}</td>
              <td className="p-2">{row.debit}</td>
              <td className="p-2">{row.balance}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex gap-2">
        <button className="bg-green-600 text-white px-4 py-2 rounded">Generate PDF</button>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Email Statement</button>
      </div>
    </div>
  );
}
