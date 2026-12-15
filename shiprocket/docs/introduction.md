# Introduction

**Magento 2 ShipRocket Shipping** (`Webkul_ShipRocket`) is a shipping carrier integration for Magento Open Source and Adobe Commerce (Enterprise) that connects your store directly with ShipRocket's shipping aggregator APIs.

With this module, store owners can fetch real-time domestic and international courier rates at checkout, generate ShipRocket orders and AWB numbers, download PDF shipping labels directly from Magento Admin, automatically cancel ShipRocket orders/AWBs when canceled in Magento, and provide live shipment tracking to customers.

---

## Architecture & Lifecycle Workflow

The flowchart below illustrates the end-to-end shipping lifecycle between the Store Administrator, Storefront Customers, and ShipRocket:

```mermaid
graph TD
    A[Admin Configures ShipRocket Credentials & Pickup Location] --> B[Shopper Enters Shipping Address at Checkout]
    B --> C{Destination Country}
    C -->|India IN| D1[Domestic Serviceability API]
    C -->|International| D2[International Serviceability API]
    D1 --> E[Display Live Courier Rates in Checkout]
    D2 --> E
    E --> F[Shopper Selects Courier & Places Order]
    F --> G[Save wk_courier_id on Quote & Sales Order]
    G --> H[Admin Creates Shipment with Shipping Label]
    H --> I[Create ShipRocket Order -> Assign AWB -> Download Label PDF]
    I --> J[Customer Tracks Shipment in Live Popup]
    G --> K{Order Canceled in Admin?}
    K -->|Yes| L[Auto-Cancel ShipRocket AWB & Order]
```

---

## Key Rules & Prerequisites

::: warning Operational Rules & Prerequisites
- **Indian Rupee (INR) Currency Requirement:** ShipRocket returns freight charges in `INR`. You must enable `INR` in **Allowed Currencies** and configure valid conversion rates before enabling the module.
- **Product Weight Required:** Every shippable item in the cart must have a positive weight (`weight > 0`) for ShipRocket to calculate rates.
- **KYC & Wallet Balance:** Live AWB assignment and label generation require a KYC-verified ShipRocket account with sufficient wallet balance.
- **Phone Validation:** Checkout enforces a **10-digit** phone number for domestic (`IN`) addresses and at least **7 digits** for international addresses.
- **Store Information & Origin:** Magento's **General > Store Information** and **Sales > Shipping Settings > Origin** must be completed before creating shipping labels.
:::

---

## Core Extension Features

- **Multi-Edition Support (`shiprocket`):** Works seamlessly on both Magento Open Source (CE) and Adobe Commerce (EE).
- **Live Courier Rates:** Fetches real-time rates from ShipRocket's courier partners (e.g., Delhivery, Xpressbees, BlueDart, DTDC, Aramex, DHL) and converts INR charges to store base currency.
- **International Shipping Support:** Optional toggle to enable international rate checks and international order creation (`/orders/create/international`) with HSN code and shipment purpose.
- **Two-Step Pickup Location Sync:** Automatically fetches your registered ShipRocket pickup addresses and stores the corresponding pickup postcode.
- **Automated AWB & PDF Label Generation:** Creates the ShipRocket order, assigns the selected courier's AWB, and attaches the downloadable PDF label to the Magento shipment.
- **Order & AWB Cancellation Sync:** Automatically cancels the ShipRocket AWB and order when a Magento order is canceled or a shipment is deleted.
- **Live Tracking Popup:** Displays real-time AWB status, tracking link, and scan history in Magento's tracking popup.
- **Configurable API Base URL:** Allows overriding the ShipRocket external API base URL from Admin configuration.
