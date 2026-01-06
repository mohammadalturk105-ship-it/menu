require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* ROUTES */
app.use("/api/auth", require("./routes/auth"));
app.use("/api/menu", require("./routes/menu"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/ratings", require("./routes/ratings"));
app.use("/api/admin", require("./routes/admin"));

/* SERVER */
const PORT = 5000;
app.listen(PORT, () => {
  console.log("Backend running on http://localhost:" + PORT);
});