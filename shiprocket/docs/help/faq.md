# FAQ & Support

## Frequently Asked Questions

### 1. Why is Indian Rupee (INR) required even if my store uses USD?
ShipRocket's API returns all courier freight charges in **INR**. Enabling `INR` in **Allowed Currencies** and setting exchange rates allows Magento to convert ShipRocket's INR rates into your store's base/display currency accurately.

### 2. Does ShipRocket provide a separate sandbox API URL?
**No.** ShipRocket uses `https://apiv2.shiprocket.in/v1/external` for all requests. However, the **API Base URL** field in Admin allows pointing to a custom proxy or mock server during development if needed.

### 3. What happens when I cancel a Magento order that has a ShipRocket shipment?
The module automatically calls ShipRocket's **Cancel AWB** and **Cancel Order** APIs, records the outcome in the order's **Comments History**, and (if canceled before pickup) ShipRocket refunds the shipping charge back to your ShipRocket wallet.

### 4. Which Magento and PHP versions are supported?
Magento Open Source & Adobe Commerce **2.4.x – 2.4.9** on **PHP 8.1 – 8.5**.

---

## Technical Support

If you need assistance or custom modifications, please create a support ticket at [Webkul UVdesk](https://webkul.uvdesk.com/).
