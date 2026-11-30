# Order Status Mapping

Order status mapping aligns Shopware 6 order states with Magento 2 order statuses. When customer orders are imported or synchronized from Shopware, their statuses are automatically converted into the corresponding Magento order states.

---

## Accessing Order Status Mapping

1. Navigate to **Shopware Magento Connect** &rarr; **Manage ShopWare Stores**.
2. Click **Edit** on your target store.
3. Select the **Order Status Mapping** tab from the left sidebar.

---

## Creating an Order Status Mapping

```mermaid
flowchart LR
    A["Select Magento Store Order Status"] --> B["Select Shopware Order Status"]
    B --> C["Click 'Map Order Status'"]
    C --> D["Status Alignment Saved"]
```

1. **Magento Store Order Status**: Select the target Magento order status (e.g., `Pending`, `Processing`, `Complete`, `Closed`, `Canceled`).
2. **Shopware Order Status**: Select the corresponding Shopware order state (e.g., `Open`, `In Progress`, `Completed`, `Cancelled`).
3. Click the **Map Order Status** button.

Once mapped, orders imported from Shopware with the specified state will be created in Magento with the corresponding status.

![Order Status Mapping](/images/shopware-order-status-mapping.png)

---

## Order Status Mapping Grid

The grid displays all active status associations for this store:

| Column | Description |
|---|---|
| **Entity ID** | Unique ID of the status mapping record. |
| **Magento Order Status** | Mapped Magento order status label. |
| **Shopware Order Status** | Mapped Shopware order status label. |
| **Date** | Date and time when the mapping was created. |

---

## Managing Status Mappings

* **Delete Status Mappings**: Select rows using the selection checkboxes, select **Delete** from the mass actions dropdown, and click Submit.
* **Fallback Status**: If an imported order's Shopware status is not explicitly mapped in this grid, the connector automatically applies the **Default Order Status** configured in the **Shopware General Configuration** tab.
