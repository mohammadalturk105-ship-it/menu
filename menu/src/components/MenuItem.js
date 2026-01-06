import { useState } from "react";

function MenuItem({ item, cart, setCart, language }) {
  const [opts, setOpts] = useState({
    cheese: false,
    onion: false,
    pickles: false
  });

  const addToCart = () => {
    setCart([
      ...cart,
      {
        ...item,
        options: opts,
        qty: 1
      }
    ]);
  };

  return (
    <div className="menu-card">
      <img src={`/images/${item.image}`} alt={item.name_en} />

      <h3>{language === "ar" ? item.name_ar : item.name_en}</h3>

      <p>⏱ {item.prep_time} min</p>
      <p>${item.price}</p>

      <div className="options">
        <label>
          <input
            type="checkbox"
            onChange={e => setOpts({ ...opts, cheese: e.target.checked })}
          />
          {language === "ar" ? "جبنة" : "Cheese"}
        </label>

        <label>
          <input
            type="checkbox"
            onChange={e => setOpts({ ...opts, onion: e.target.checked })}
          />
          {language === "ar" ? "بصل" : "Onion"}
        </label>

        <label>
          <input
            type="checkbox"
            onChange={e => setOpts({ ...opts, pickles: e.target.checked })}
          />
          {language === "ar" ? "مخلل" : "Pickles"}
        </label>
      </div>

      <button onClick={addToCart}>➕ Add to Cart</button>
    </div>
  );
}

export default MenuItem;
