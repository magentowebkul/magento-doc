# Module Configuration

## Creating ShipRocket API Credentials

Before configuring Magento, create an API user in your ShipRocket account:

1. **Sign Up / Log In to ShipRocket:** Open [ShipRocket](https://app.shiprocket.in/) and sign up or log in using your business phone number, Google, or email.

![ShipRocket Sign Up and Login](/images/shiprocket-login-signup.png)

2. **Open Settings & Add Pickup Address:** Once logged in to your ShipRocket Dashboard, click **Settings** in the left sidebar. Under **Company Setup**, ensure your **Domestic KYC** is verified and add at least one pickup address under **Pickup Addresses**.

![ShipRocket Dashboard Settings](/images/shiprocket-dashboard-settings.png)
![ShipRocket Pickup Addresses in Settings](/images/pickup-address.webp)

3. **Open Additional Settings:** Scroll to **Additional Settings** and click **API Users** to generate credentials for Magento (or click **Sandbox** for test credentials).

![ShipRocket Additional Settings](/images/shiprocket-additional-settings.png)

4. **Add New API User:** Click **+ Add New API User** and enter an **Email ID** that is **different from your registered ShipRocket email**. Optionally add comma-separated IPs under **Allowed IPs for PII Access**.

![Add New ShipRocket API User](/images/shiprocket-api-add-user.png)

5. **Select API Modules:** Open **Select Modules to Access**, enable **Orders(create, update)**, **Shipments**, and **Courier**, click **Apply**, and click **Create User**. ShipRocket will send the generated API password to that email.

![Select ShipRocket API User Modules](/images/shiprocket-api-user-modules.png)

6. **Optional — Sandbox Access:** To test order creation and shipping workflows without affecting live orders or your wallet balance, go to **Settings > Additional Settings > Sandbox**, toggle **Sandbox Access** on, and use the generated Sandbox **API Email** and **Password**.

![ShipRocket Sandbox Access](/images/shiprocket-sandbox-access.png)

---

## Magento Module Configuration

Navigate to **Stores > Configuration > Sales > Delivery Methods > Webkul ShipRocket Shipping Method** to configure the module.

![ShipRocket Delivery Method Configuration](/images/admin-config-1.png)
![ShipRocket Error & International Settings](/images/admin-config-2.png)
![ShipRocket Support Information](/images/admin-config-support.png)

### Configuration Fields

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

::: warning Token & Cache
If you update your ShipRocket API credentials or pickup location, flush the `config` cache (`php bin/magento cache:flush config`) to ensure fresh values are used immediately.
:::
