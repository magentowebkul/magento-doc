# Order & AWB Cancellation

**Magento 2 ShipRocket Shipping** automatically synchronizes cancellations from Magento to ShipRocket so you don't have to cancel orders or AWBs manually in the ShipRocket dashboard.

---

## How Cancellation Sync Works

1. **Order Cancellation:**
   * When Admin clicks **Cancel** on a Magento order (`Sales > Orders > View > Cancel`) that was placed with ShipRocket:
   * The module collects any linked ShipRocket order IDs and AWB tracking numbers from the order's shipments.
   * It automatically cancels both the AWB and the order in ShipRocket.
   * The cancellation result is logged to `var/log/shiprocket.log`, added to the order's **Comments History**, and displayed as an Admin notification.

2. **Direct Shipment Deletion:**
   * If a shipment is deleted in Magento, the module cancels the associated ShipRocket AWB and order before deletion.

::: tip Wallet Refund
When an AWB is canceled before courier pickup, ShipRocket refunds the deducted shipping charge back to your ShipRocket wallet.
:::
