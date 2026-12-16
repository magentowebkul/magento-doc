# International Shipping

By default, ShipRocket calculates domestic rates within India (`IN`). You can enable international rate calculation and international order creation for non-Indian shipping addresses.

---

## Configuration Fields

Under **Stores > Configuration > Sales > Delivery Methods > Webkul ShipRocket Shipping Method**:

| Field | Description |
| :--- | :--- |
| **Enable International Shipping** | Set to `Yes` to enable ShipRocket rates and shipments for addresses outside India. |
| **International Purpose of Shipment** | Select `Gift`, `Sample`, `Commercial`, or `Personal`. |
| **Default HSN Code** | Fallback HSN code sent with each item on international ShipRocket orders (default: `000000`). |

**Purpose of Shipment Options:**
- **Commercial:** Standard paid eCommerce/retail orders sold to international customers (recommended for regular store orders).
- **Gift:** Non-commercial gift shipments sent to recipients.
- **Sample:** Product samples sent for evaluation or promotional purposes.
- **Personal:** Personal effects or non-business items.

---

## How International Shipping Works

1. **Checkout Rates:** When a customer selects a non-Indian address and **Enable International Shipping = Yes**, the module fetches live international courier rates from ShipRocket using the pickup postcode, destination country, package weight (in kg), and purpose of shipment.
2. **Unavailable Behavior:** If **Enable International Shipping = No** for a non-Indian address, ShipRocket either hides the method or displays your **Displayed Error Message** (when **Show Method if Not Applicable = Yes**).
3. **Phone Validation:** For international addresses, checkout accepts any phone number with at least **7 digits** (ignoring spaces/dashes/parentheses), whereas domestic (India) addresses require **10 digits**.
4. **Order Creation:** When creating a shipment in Admin for an international order, the module automatically submits an international ShipRocket order with the configured **Purpose of Shipment**, `INR` currency, and **Default HSN Code** per item.

::: warning ShipRocket Account Requirement
Your ShipRocket account must have **KYC verification** and **International Shipping (ShipRocket X)** activated to return live international courier rates.
:::
