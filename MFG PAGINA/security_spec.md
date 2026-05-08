# Security Specification for MFG PRODUCTOS QUE FUNCIONAN

## 1. Data Invariants
- A product must always have a price and a category.
- An order must have items, a valid delivery day (Martes, Jueves, Sábado), and contact info.
- Orders are write-only by clients (create), and only searchable by ID or specific phone if needed (but for now, we'll keep it simple: create allowed, read restricted).
- Products are read-only for public, write-only for admins.

## 2. The "Dirty Dozen" Payloads (Examples to Reject)
1. **Price Poisoning**: Create product with price -100.
2. **Identity Spoofing**: User A trying to read Order B.
3. **Ghost Field**: Adding `discount: 99` to a product they don't own.
4. **ID Injection**: Massive 2MB string as `productId`.
5. **Terminal State Break**: Updating an order status from "delivered" to "pending".
6. **Delivery Bypass**: Selecting "Lunes" as delivery day.
7. **Resource Exhaustion**: Sending 50,000 items in a single order array.
8. **PII Leak**: Publicly listing all orders with customer phone numbers.
9. **Admin Escalation**: Attempting to set `isAdmin: true` on a user doc.
10. **Timestamp Fraud**: Sending a custom `createdAt` in the past.
11. **Negative Stock**: Selling more than available.
12. **Shadow Field**: Adding custom metadata to orders.

## 3. Test Runner (Conceptual)
The rules will enforce:
- `orders`: `create` only if schema valid. `read` only for owners (by session or phone correlation, but since it's anonymous-friendly, maybe session/auth-based if we use auth).
- `products`: Public `read`. No `write` unless admin.
- `categories`: Public `read`. No `write` unless admin.

For now, I'll assume standard users can create orders without auth (common for WhatsApp shops), but it's safer with auth. The user didn't mention auth, but it's a good practice. I'll use simple public-create-with-validation for orders if no auth is used, or `auth != null` if required.

Let's stick to `auth != null` for order tracking if they want "Confirmación por correo/WhatsApp". I'll implement Google Login as it's standard in these templates.
