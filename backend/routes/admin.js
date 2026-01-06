const express = require("express");
const router = express.Router();
const admin = require("../middleware/admin");
const controller = require("../controllers/adminController");

router.get("/menu", admin, controller.getMenu);
router.post("/menu", admin, controller.addItem);
router.put("/menu/:id", admin, controller.updateItem);
router.delete("/menu/:id", admin, controller.deleteItem);

module.exports = router;