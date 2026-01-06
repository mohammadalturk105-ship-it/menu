import { useEffect, useState } from "react";
import MenuItem from "./MenuItem";

function Menu({ cart, setCart, language }) {
  const [menu, setMenu] = useState([]);
  const [cats, setCats] = useState([]);
  const [active, setActive] = useState("");

  useEffect(() => {
  fetch("http://localhost:5000/api/menu")
    .then(r => r.json())
    .then(data => {
      if (!Array.isArray(data)) {
        setMenu([]);
        setCats([]);
        return;
      }

      setMenu(data);
      const c = [...new Set(data.map(i => i.category))];
      setCats(c);
      setActive(c[0] || "");
    })
    .catch(() => {
      setMenu([]);
      setCats([]);
    });
}, []);

  return (
    <>
      <div className="category-bar">
        {cats.map(c => (
          <button
            key={c}
            className={active === c ? "active" : ""}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {menu.filter(i => i.category === active).map(i => (
          <MenuItem
            key={i.id}
            item={{ ...i, en: i.name_en, ar: i.name_ar, time: i.prep_time }}
            cart={cart}
            setCart={setCart}
            language={language}
          />
        ))}
      </div>
    </>
  );
}

export default Menu;
