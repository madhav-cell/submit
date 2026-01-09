const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ProductSupplier = sequelize.define("ProductSupplier", {}, { timestamps: false });

module.exports = ProductSupplier;
