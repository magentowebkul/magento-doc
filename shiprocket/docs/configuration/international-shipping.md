# International Shipping

By default, ShipRocket calculates domestic rates within India (`IN`). You can enable international rate calculation and international order creation for non-Indian shipping addresses.

---

## Configuration Fields

Under **Stores > Configuration > Sales > Delivery Methods > Webkul ShipRocket Shipping Method**:

| Field | Description |
| :--- | :--- |
| **Enable International Shipping** | Set to `Yes` to enable ShipRocket rates and shipments outside India (`country != IN`). |
| **International Purpose of Shipment** | Select `Gift` (`1`), `Sample` (`2`), `Commercial` (`3`), or `Personal` (`4`). |
| **Default HSN Code** | Fallback HSN code sent with each item on international ShipRocket orders (default: `000000`). |

---

## How International Shipping Works

1. **Checkout Rates:** When a customer selects a non-Indian address (`!= IN`) and **Enable International Shipping = Yes**, the module calls ShipRocket's **International Serviceability API** (`/courier/international/serviceability`) using the pickup postcode, destination ISO2 country code, package weight (in kg), and purpose of shipment.
2. **Unavailable Behavior:** If **Enable International Shipping = No** for a non-Indian address, ShipRocket either hides the method or displays your **Displayed Error Message** (when **Show Method if Not Applicable = Yes**).
3. **Phone Validation:** For international addresses (`!= IN`), checkout accepts any phone number with at least **7 digits** (ignoring spaces/dashes/parentheses), whereas domestic (`IN`) addresses require **10 digits**.
4. **Order Creation:** When creating a shipment in Admin for an international order, the module calls `/orders/create/international` with `is_international = 1`, `purpose_of_shipment`, `currency = INR`, `payment_method = Prepaid`, and the configured `hsn` code per item.

::: warning ShipRocket Account Requirement
Your ShipRocket account must have **KYC verification** and **International Shipping (ShipRocket X)** activated to return live international courier rates.
:::
