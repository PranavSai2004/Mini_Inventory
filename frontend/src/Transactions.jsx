import React from 'react';

const Transactions = ({ transactions }) => (
  <div style={{ marginTop: '40px' }}>
    <h2>Transactions Log</h2>
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {transactions.map((t, index) => (
        <li key={index} style={{ marginBottom: '5px', padding: '5px', borderBottom: '1px solid #ddd' }}>
          [{new Date(t.date).toLocaleString()}] <strong>{t.action}</strong> - {t.name} ({t.quantity >=0 ? `+${t.quantity}` : t.quantity} pcs)
        </li>
      ))}
    </ul>
  </div>
);

export default Transactions;
