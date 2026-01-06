const db = require("../config/db");

/* CREATE ORDER */
exports.createOrder = (req, res) => {
  const userId = req.user.id;
  const { cart, total_price } = req.body;

  if (!cart || cart.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const itemsIds = cart.map(i => i.id).join(",");
  const itemsNames = cart
    .map(i => ${i.name} x${i.qty})
    .join(", ");

  const sql = `
    INSERT INTO orders (user_id, total_price, items_ids, items_names)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [userId, total_price, itemsIds, itemsNames],
    (err, result) => {
      if (err) {
        console.error("Order insert error:", err);
        return res.status(500).json({ message: "Order failed" });
      }

      res.json({
        message: "Order placed",
        orderId: result.insertId
      });
    }
  );
};

/* GET ALL ORDERS (ADMIN) */
exports.getOrders = (req, res) => {
  db.query(
    "SELECT * FROM orders ORDER BY created_at DESC",
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
};