const router = require("express").Router();
const db = require("../config/db");

router.post("/", (req, res) => {
  const { menu_item_id, rating } = req.body;

  db.query(
    "INSERT INTO ratings (menu_item_id, rating) VALUES (?, ?)",
    [menu_item_id, rating],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

router.get("/:id", (req, res) => {
  db.query(
    "SELECT AVG(rating) AS avg FROM ratings WHERE menu_item_id=?",
    [req.params.id],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows[0]);
    }
  );
});

module.exports = router;
