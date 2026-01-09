require("dotenv").config(); // 👈 LOAD ENV FIRST (VERY IMPORTANT)

const app = require("./app");
const { sequelize } = require("./models"); // 👈 IMPORT SEQUELIZE INSTANCE

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database connection established successfully.");

    await sequelize.sync({ alter: true }); // dev-only
    console.log("Database synced.");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Unable to start server:", error);
    process.exit(1);
  }
}

startServer();
