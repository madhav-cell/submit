

## Endpoint
GET /api/companies/:companyId/alerts/low-stock

## Logic
1. Fetch inventory for all warehouses under the company
2. Compare inventory quantity with product-type threshold
3. Check recent sales (last 30 days)
4. Calculate days until stockout
5. Include supplier details for reordering

## Edge Cases
- Products with no recent sales are ignored
- Products without suppliers return null supplier
- Supports multiple warehouses
