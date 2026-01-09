const express = require("express");
const router = express.Router();
const { Inventory, Product, Warehouse } = require("../models");

router.get(
  "/api/companies/:companyId/alerts/low-stock",
  async (req, res) => {
    res.json({ alerts: [], total_alerts: 0 });
  }
);

module.exports = router;
