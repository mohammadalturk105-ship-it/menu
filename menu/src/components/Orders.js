import { useEffect, useState } from "react";

function Orders({ close }) {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/api/orders", {
      headers: { Authorization: "Bearer " + token }
    })
      .then(r => r.json())
      .then(d => Array.isArray(d) && setOrders(d));
  }, [token]);

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Orders</h2>
        <button onClick={close}>✖</button>
      </div>

      {orders.map(o => (
        <div key={o.id} className="order-card">
          <b>Order #{o.id}</b>
          <div>Total: ${o.total_price}</div>
        </div>
      ))}
    </div>
  );
}

export default Orders;
