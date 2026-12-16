# Shipment & Label Generation

When an order is placed using a ShipRocket courier, Admin generates the ShipRocket order, AWB tracking number, and PDF shipping label directly from the Magento shipment workflow.

---

## Step-by-Step Shipment Creation

1. Navigate to **Sales > Orders** and open the order placed with ShipRocket.

![Admin Order View](/images/admin-order-view.png)

2. Click **Ship** in the top action bar.
3. Under **Shipment Options**, check **Create Shipping Label** and click **Submit Shipment...** to open the **Create Packages** modal.

![New Shipment — Create Shipping Label](/images/admin-new-shipment.png)

4. Click **Add Products to Package**, select the items, enter package **Weight** and **Length / Width / Height** (automatically converted to `kg` and `cm`; dimensions default to `0.5 cm` if left at `0`), and click **Save**.

![Create Packages Modal](/images/admin-create-packages.png)

---

## What Happens Behind the Scenes

```mermaid
sequenceDiagram
    participant Admin as Magento Admin
    participant SR as ShipRocket
    Admin->>SR: 1. Create Domestic or International Order
    SR-->>Admin: Returns ShipRocket Order & Shipment ID
    Admin->>SR: 2. Assign AWB for Selected Courier
    SR-->>Admin: Returns AWB Tracking Number
    Admin->>SR: 3. Request Shipping Label PDF
    SR-->>Admin: Returns PDF Label URL
    Admin->>SR: 4. Download PDF Label
    Admin-->>Admin: Attach AWB & Label PDF to Magento Shipment
```

1. **Print Shipping Label:** Open **Sales > Shipments > View** and click **Print Shipping Label** to download the official ShipRocket PDF label.

![ShipRocket Shipping Label PDF](/images/shipment-label.webp)
2. **Saved IDs:** `shiprocket_order_id` and `shiprocket_shipment_id` are stored on `sales_shipment` for tracking and cancellation sync.

::: warning KYC & Wallet Balance Required
ShipRocket blocks `/courier/assign/awb` if your ShipRocket account has not completed KYC verification or lacks sufficient wallet balance for the courier charge.
:::
