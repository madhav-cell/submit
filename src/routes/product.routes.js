const express = require("express");
const router = express.Router();
const { Product, Inventory, sequelize } = require("../models");

router.post("/api/products", async (req, res) => {
  const { name, sku, price, warehouse_id, initial_quantity } = req.body;
  const transaction = await sequelize.transaction();

  try {
    const product = await Product.create(
      { name, sku, price },
      { transaction }
    );

    if (warehouse_id && initial_quantity !== undefined) {
      await Inventory.create(
        { product_id: product.id, warehouse_id, quantity: initial_quantity },
        { transaction }
      );
    }

    await transaction.commit();
    res.status(201).json({ product_id: product.id });

  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
