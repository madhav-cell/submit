require("dotenv").config();
const express = require("express");

const productRoutes = require("./routes/product.routes");
const alertRoutes = require("./routes/alert.routes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("StockFlow Inventory System is running 🚀");
});

app.use(productRoutes);
app.use(alertRoutes);

module.exports = app;
