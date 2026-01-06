const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* GET MENU ITEMS */
router.get("/", (req, res) => {
  db.query("SELECT * FROM menu_items", (err, rows) => {
    if (err) {
      console.error("Menu error:", err);
      return res.status(500).json({ message: "DB error" });
    }
    res.json(rows);
  });
});

module.exports = router;
