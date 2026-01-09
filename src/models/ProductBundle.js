const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ProductBundle = sequelize.define("ProductBundle", {
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

module.exports = ProductBundle;
