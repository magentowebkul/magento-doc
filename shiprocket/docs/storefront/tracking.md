# Live Order Tracking

Once a shipment and AWB number are generated, both customers and administrators can view real-time ShipRocket tracking updates directly inside Magento.

---

## Tracking from Storefront & Admin

- **Customer (Storefront):** Go to **My Account > My Orders > View Order > Order Shipments** and click **Track this shipment**.
- **Admin:** Go to **Sales > Shipments > View** (or **Sales > Orders > View > Shipments**) and click **Track this shipment**.

---

## Information Displayed in Tracking Popup

The tracking popup calls ShipRocket's `/courier/track/awb/{awb}` API and displays:

- **Tracking Number** (AWB code)
- **Carrier** (`Webkul ShipRocket Shipping`)
- **Current Status** (mapped from ShipRocket numeric status codes, e.g., *Shipped*, *In Transit*, *Out For Delivery*, *Delivered*, *RTO Initiated*)
- **Tracking URL** (direct ShipRocket tracking link)
- **Scan History:** Date/time, hub location, activity, and status label for each checkpoint

![ShipRocket Tracking Popup](/images/tracking-popup.webp)
