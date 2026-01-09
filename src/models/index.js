const sequelize = require("../config/database");

const Company = require("./Company");
const Warehouse = require("./Warehouse");
const Product = require("./Product");
const Inventory = require("./Inventory");
const Supplier = require("./Supplier");
const ProductSupplier = require("./ProductSupplier");
const ProductBundle = require("./ProductBundle");
const ProductType = require("./ProductType");

/* Associations */

// Company → Warehouses
Company.hasMany(Warehouse, { foreignKey: "company_id" });
Warehouse.belongsTo(Company, { foreignKey: "company_id" });

// Product ↔ Warehouse (Inventory)
Product.belongsToMany(Warehouse, {
  through: Inventory,
  foreignKey: "product_id"
});
Warehouse.belongsToMany(Product, {
  through: Inventory,
  foreignKey: "warehouse_id"
});

Inventory.belongsTo(Product, { foreignKey: "product_id" });
Inventory.belongsTo(Warehouse, { foreignKey: "warehouse_id" });

// Product ↔ Supplier
Product.belongsToMany(Supplier, {
  through: ProductSupplier,
  foreignKey: "product_id"
});
Supplier.belongsToMany(Product, {
  through: ProductSupplier,
  foreignKey: "supplier_id"
});

// Product → ProductType
ProductType.hasMany(Product, { foreignKey: "product_type_id" });
Product.belongsTo(ProductType, { foreignKey: "product_type_id" });

// Product Bundles (Self-reference)
Product.belongsToMany(Product, {
  as: "BundleItems",
  through: ProductBundle,
  foreignKey: "bundle_id",
  otherKey: "child_product_id"
});

module.exports = {
  sequelize,
  Company,
  Warehouse,
  Product,
  Inventory,
  Supplier,
  ProductSupplier,
  ProductBundle,
  ProductType
};
