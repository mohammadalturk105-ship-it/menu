import { useEffect, useState } from "react";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [items, setItems] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:5000/api/orders", {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(setOrders);
  }, [token]);

  const loadReceipt = orderId => {
    fetch(`http://localhost:5000/api/orders/${orderId}`, {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setSelectedOrder(orderId);
      });
  };

  return (
    <div style={{ margin: "40px" }}>
      <h2>Order History</h2>

      {orders.map(o => (
        <div
          key={o.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px"
          }}
        >
          <div>Order #{o.id}</div>
          <div>Total: ${o.total_price}</div>
          <button onClick={() => loadReceipt(o.id)}>
            View Receipt
          </button>
        </div>
      ))}

      {selectedOrder && (
        <div style={{ marginTop: "20px" }}>
          <h3>Receipt for Order #{selectedOrder}</h3>

          {items.map((i, idx) => (
            <div key={idx}>
              <strong>{i.menu_item}</strong> x {i.quantity}
              <div style={{ fontSize: "12px", color: "#555" }}>
                {Object.entries(JSON.parse(i.options || "{}"))
                  .filter(o => o[1])
                  .map(o => (
                    <span key={o[0]}>+ {o[0]} </span>
                  ))}
              </div>
            </div>
          ))}

          <button onClick={() => window.print()}>
            Print Receipt
          </button>
        </div>
      )}
    </div>
  );
}

export default OrderHistory;
