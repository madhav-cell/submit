const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ProductType = sequelize.define("ProductType", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  low_stock_threshold: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

module.exports = ProductType;
