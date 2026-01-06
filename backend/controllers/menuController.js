const db = require("../config/db");

exports.getMenu = (req, res) => {
  db.query("SELECT * FROM menu_items", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

exports.addItem = (req, res) => {
  db.query("INSERT INTO menu_items SET ?", req.body, err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Item added" });
  });
};

exports.updateItem = (req, res) => {
  db.query(
    "UPDATE menu_items SET ? WHERE id=?",
    [req.body, req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Item updated" });
    }
  );
};

exports.deleteItem = (req, res) => {
  db.query("DELETE FROM menu_items WHERE id=?", [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Item deleted" });
  });
};
