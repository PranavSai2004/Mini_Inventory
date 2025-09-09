import React from 'react';

const Alert = ({ products }) => (
  <div style={{ background: '#FF6666', color: '#fff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
    <strong>Low Stock Alert!</strong>
    <ul>
      {products.map(p => <li key={p._id}>{p.name} - {p.quantity} pcs</li>)}
    </ul>
  </div>
);

export default Alert;
