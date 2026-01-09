/**
 * Mock service for sales data
 * In real system this would query orders table or analytics service
 */

async function getRecentSales(productId, warehouseId) {
  // Mock: return random sales for last 30 days
  return Math.floor(Math.random() * 100);
}

module.exports = {
  getRecentSales
};
