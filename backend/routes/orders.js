const router = require("express").Router();
const db = require("../config/db");

router.post("/", (req, res) => {
  const { items } = req.body;

  db.query("INSERT INTO orders () VALUES ()", (err, orderResult) => {
    if (err) return res.status(500).json(err);

    const orderId = orderResult.insertId;

    const values = items.map(i => [
      orderId,
      i.id,
      i.qty,
      i.total_price,
    ]);

    db.query(
      "INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES ?",
      [values],
      err2 => {
        if (err2) return res.status(500).json(err2);
        res.json({ success: true });
      }
    );
  });
});

router.get("/", (req, res) => {
  db.query(`
    SELECT o.id, m.name_en, oi.quantity, oi.price
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    JOIN menu_items m ON oi.menu_item_id = m.id
    ORDER BY o.id DESC
  `, (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

module.exports = router;
