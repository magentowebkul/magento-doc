# Admin Order Creation

Store administrators can also create orders directly from Magento Admin using live ShipRocket courier rates.

---

## Creating an Order in Admin

1. Navigate to **Sales > Orders > Create New Order**.
2. Select an existing customer (or create a new customer) and add products (`weight > 0`) to the order.
3. Fill in the **Shipping Address** (and **Billing Address**).
4. Under **Shipping Method**, click **Get shipping methods and rates**.
5. Select one of the live ShipRocket courier rates listed under **Webkul ShipRocket Shipping**.
6. Select the **Payment Method** and click **Submit Order**.

::: tip Method ID Normalization
ShipRocket courier names often contain spaces (e.g., `shiprocket_xpressbees surface`). The module's Admin order template normalizes HTML radio IDs so every ShipRocket sub-method can be selected cleanly in Admin.
:::
