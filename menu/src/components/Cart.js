import { useEffect, useState } from "react";

function Cart({ cart, setCart, checkout }) {
  const [timers, setTimers] = useState([]);

  useEffect(() => {
    setTimers(cart.map(i => i.prep_time * 60));
  }, [cart]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(t =>
        t.map(time => (time > 0 ? time - 1 : 0))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const remove = index => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart">
      <h3>🛒 Cart</h3>

      {cart.map((item, index) => (
        <div key={index} className="cart-row">
          <strong>{item.name_en}</strong>
          <div>
            {item.options?.cheese && "🧀 "}
            {item.options?.onion && "🧅 "}
            {item.options?.pickles && "🥒 "}
          </div>

          <div>
            ⏱ {Math.floor(timers[index] / 60)}:
            {(timers[index] % 60).toString().padStart(2, "0")}
          </div>

          <button onClick={() => remove(index)}>❌</button>
        </div>
      ))}

      <h4>Total: ${total}</h4>

      <button onClick={checkout}>Checkout & Print</button>
    </div>
  );
}

export default Cart;
