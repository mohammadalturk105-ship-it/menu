const db = require("../config/db");

/* GET MENU ITEMS */
exports.getMenu = (req, res) => {
  db.query(
    "SELECT id, name_en, name_ar, price, prep_time, category, image FROM menu_items",
    (err, rows) => {
      if (err) {
        console.error("ADMIN GET MENU ERROR:", err);
        return res.status(500).json({ message: "Server error" });
      }
      res.json(rows);
    }
  );
};

/* ADD ITEM */
exports.addItem = (req, res) => {
  const { name_en, name_ar, price, prep_time, category, image } = req.body;

  db.query(
    `INSERT INTO menu_items 
     (name_en, name_ar, price, prep_time, category, image)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name_en, name_ar, price, prep_time, category, image],
    (err, result) => {
      if (err) {
        console.error("ADMIN ADD ITEM ERROR:", err);
        return res.status(500).json({ message: "Server error" });
      }
      res.json({ id: result.insertId });
    }
  );
};

/* UPDATE ITEM */
exports.updateItem = (req, res) => {
  db.query(
    "UPDATE menu_items SET ? WHERE id = ?",
    [req.body, req.params.id],
    err => {
      if (err) {
        console.error("ADMIN UPDATE ERROR:", err);
        return res.status(500).json({ message: "Server error" });
      }
      res.json({ message: "Updated" });
    }
  );
};

/* DELETE ITEM */
exports.deleteItem = (req, res) => {
  db.query(
    "DELETE FROM menu_items WHERE id = ?",
    [req.params.id],
    err => {
      if (err) {
        console.error("ADMIN DELETE ERROR:", err);
        return res.status(500).json({ message: "Server error" });
      }
      res.json({ message: "Deleted" });
    }
  );
};