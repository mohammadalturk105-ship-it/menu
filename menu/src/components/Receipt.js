import { useEffect } from "react";

function Receipt({ order = [], close }) {
  useEffect(() => {
    setTimeout(() => window.print(), 500);
  }, []);

  if (!order.length) return null;

  const total = order.reduce(
    (s, i) => s + i.price * i.qty,
    0
  );

  return (
    <div className="receipt">
      <h2>Turk Food's Receipt</h2>

      {order.map((i, idx) => (
        <div key={idx}>
          {i.name_en} × {i.qty} — ${i.price}
        </div>
      ))}

      <hr />
      <h3>Total: ${total}</h3>

      <button onClick={close}>Close</button>
    </div>
  );
}

export default Receipt;
