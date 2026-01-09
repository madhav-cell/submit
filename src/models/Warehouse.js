const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Warehouse = sequelize.define("Warehouse", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  location: DataTypes.STRING
});

module.exports = Warehouse;
