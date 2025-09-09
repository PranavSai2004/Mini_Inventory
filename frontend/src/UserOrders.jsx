import React, { useEffect, useState } from "react";
import API from "./utils/api";

export default function UserOrders(){
  const [orders, setOrders] = useState([]);
  useEffect(()=> {
    API.get("/orders/my-orders").then(r=> setOrders(r.data)).catch(err => console.error(err));
  },[]);
  return (
    <div className="container">
      <h2>My Orders</h2>
      {orders.map(o => (
        <div key={o._id} className="card" style={{marginBottom:12}}>
          <div><strong>Order ID:</strong> {o._id}</div>
          <div>Date: {new Date(o.date).toLocaleString()}</div>
          <div>Total: ₹{o.totalPrice}</div>
          <ul>
            {o.items.map(it => <li key={it._id}>{it.name} x {it.quantity}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
