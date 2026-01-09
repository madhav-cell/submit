const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Inventory = sequelize.define("Inventory", {
  quantity: DataTypes.INTEGER
});

module.exports = Inventory;
