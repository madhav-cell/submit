const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Product = sequelize.define("Product", {
  name: DataTypes.STRING,
  sku: { type: DataTypes.STRING, unique: true },
  price: DataTypes.DECIMAL
});

module.exports = Product;
