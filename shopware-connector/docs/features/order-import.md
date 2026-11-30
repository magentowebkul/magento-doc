# Order Import & Sync

The **Import Order From Shopware** feature enables merchants to synchronize customer orders placed on Shopware 6 directly into Magento 2. This streamlines centralized order processing, fulfillment, invoicing, and reporting.

---

## Accessing Order Import

1. Navigate to **Shopware Magento Connect** &rarr; **Manage ShopWare Stores**.
2. Click **Edit** on your configured store.
3. Select the **Import Order From Shopware** tab.

---

## Importing Orders

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Store Administrator
    participant UI as Admin Import Tab
    participant Queue as Queue (swimport.importorder)
    participant M2 as Magento Sales Order

    Admin->>UI: Click "Import Order"
    UI->>Queue: Request order batches from Shopware API and publish to queue
    UI-->>Admin: Show status notification
    Queue->>M2: Create customer quote, map billing/shipping addresses, & items
    Queue->>M2: Apply order status (based on Order Status Mapping)
    Queue->>M2: Generate Magento Increment ID & save order mapping
    Admin->>UI: View synced orders in Synced Orders Grid
```

1. Click the **Import Order** button.
2. The connector pulls orders from Shopware 6, including:
   * Customer details (guest or registered account)
   * Billing and shipping addresses
   * Ordered items, quantities, and pricing
   * Tax and shipping calculations
3. The queue consumer `swimport.importorder` processes the order records and creates standard Magento sales orders.

::: important Consumer Running Required
Ensure the order queue consumer is running:
```bash
php bin/magento queue:consumers:start swimport.importorder &
```
:::

![Order Import and Synced Orders Grid](/images/shopware-order-import.png)

---

## Automatic Real-Time Product Creation

If an imported order contains a product that has not yet been synced to the Magento catalog:
* The connector automatically creates the required product in Magento during order creation.
* This ensures that order totals, stock deductions, and line items remain fully intact without breaking the order import pipeline.

---

## Synced Orders Grid

The grid lists all orders successfully imported for the selected store:

| Column | Description |
|---|---|
| **Magento Order Id** | Magento order increment ID (e.g. `000000042`). |
| **Shopware Order Id** | Shopware 6 order UUID. |
| **Order Status** | Current order status in Magento (aligned with [Order Status Mapping](/features/order-status-mapping.html)). |
| **Purchase Date** | Original date and time when the order was placed in Shopware. |

---

## Managing Imported Orders

* **Delete**: Select imported order entries using the mass action checkbox and select **Delete** to remove the mapping entry from the connector table without removing the order from Magento sales history.
