# Module Configuration

Navigate to **Stores > Configuration > Sales > Delivery Methods > Webkul ShipRocket Shipping Method** to configure the module.

![ShipRocket Delivery Method Configuration](/images/admin-config-1.png)
![ShipRocket Error & International Settings](/images/admin-config-2.png)
![ShipRocket Support Information](/images/admin-config-support.png)

---

## Configuration Fields

| Field | Description |
| :--- | :--- |
| **Enabled** | Set to `Yes` to enable ShipRocket shipping on Storefront and Admin Order Create. |
| **Title** | Carrier title displayed to customers at checkout (default: `Webkul ShipRocket Shipping`). |
| **API Base URL** | ShipRocket external API base URL (default: `https://apiv2.shiprocket.in/v1/external`). |
| **API Email** | Email address of your ShipRocket API user. |
| **API Password** | Password of your ShipRocket API user (stored encrypted). |
| **Default Pickup Location** | Dropdown populated automatically from ShipRocket after valid API credentials are saved. |
| **Ship to Applicable Countries** | Choose `All Allowed Countries` or `Specific Countries`. |
| **Ship to Specific Countries** | Select allowed destination countries when `Specific Countries` is chosen. |
| **Show Method if Not Applicable** | Set to `Yes` to display the error message when ShipRocket is unavailable for an address. |
| **Displayed Error Message** | Message shown to shoppers when ShipRocket is unavailable. |

---

## Two-Step Setup Process

1. **Step 1 — Save Credentials:** Set **Enabled = Yes**, enter **API Email** and **API Password**, and click **Save Config**. The module authenticates with ShipRocket, caches the Bearer token for 20 days, and fetches your pickup locations.

![ShipRocket Account Setup](/images/signup-shiprocket.webp)

2. **Step 2 — Select Pickup Location:** Choose your **Default Pickup Location** from the dropdown and click **Save Config** again. The module automatically saves the matching **Pickup Postcode** for rate calculation.

![ShipRocket Pickup Locations](/images/pickup-address.webp)

::: warning Token & Cache
If you update your ShipRocket API credentials or pickup location, flush the `config` cache (`php bin/magento cache:flush config`) to ensure fresh values are used immediately.
:::
