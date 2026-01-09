const { Sequelize } = require("sequelize");

// 👇 HARD-CODE dialect to remove env dependency
const sequelize = new Sequelize(
  "stockflow",        // DB name
  "root",             // username
  "Madhav@2109",      // password
  {
    host: "localhost",
    dialect: "mysql", // 👈 EXPLICITLY SET
    logging: false
  }
);

module.exports = sequelize;
