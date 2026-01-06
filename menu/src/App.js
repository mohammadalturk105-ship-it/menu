import { useState } from "react";
import { jwtDecode } from "jwt-decode";

import Login from "./components/Login";
import Signup from "./components/Signup";
import Menu from "./components/Menu";
import Orders from "./components/Orders";
import AdminPanel from "./components/AdminPanel";
import Cart from "./components/Cart";
import Receipt from "./components/Receipt";

function App() {
  const storedToken = localStorage.getItem("token");
  const user = storedToken ? jwtDecode(storedToken) : null;

  const [token, setToken] = useState(storedToken);
  const [page, setPage] = useState("menu");
  const [cart, setCart] = useState([]);
  const [language, setLanguage] = useState("en");
  const [receipt, setReceipt] = useState(null);

  const checkout = () => {
    setReceipt(cart);
    setCart([]);
  };

  /* NOT LOGGED IN */
  if (!token) {
    return (
      <div>
        <Login setToken={setToken} />
        <Signup />
      </div>
    );
  }

  return (
    <>
      <header className="header">
        <h1>Turk Food's</h1>

        <div style={{ margin: "10px" }}>
          <button onClick={() => setLanguage("en")}>EN</button>
          <button onClick={() => setLanguage("ar")}>AR</button>
        </div>

        <nav>
          <button onClick={() => setPage("menu")}>Menu</button>

          {user?.is_admin === 1 && (
            <>
              <button onClick={() => setPage("orders")}>Orders</button>
              <button onClick={() => setPage("admin")}>Admin</button>
            </>
          )}

          <button
            onClick={() => {
              localStorage.removeItem("token");
              setToken(null);
            }}
          >
            Sign Out
          </button>
        </nav>
      </header>

      {page === "menu" && (
        <>
          <Menu
            token={token}
            cart={cart}
            setCart={setCart}
            language={language}
          />

          <Cart
            cart={cart}
            setCart={setCart}
            checkout={checkout}
          />
        </>
      )}

      {page === "orders" && user?.is_admin === 1 && (
        <Orders token={token} />
      )}

      {page === "admin" && user?.is_admin === 1 && (
        <AdminPanel close={() => setPage("menu")} />
      )}

      {receipt && (
        <Receipt
          order={receipt}
          close={() => setReceipt(null)}
        />
      )}
    </>
  );
}

export default App;
