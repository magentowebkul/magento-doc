# Module Configuration

After installing the extension, navigate to **Webkul Telr Payment > Configuration Settings** in the Magento Admin sidebar (or **Stores > Configuration > Sales > Payment Methods > Webkul Telr Payments**).

![Webkul Telr Payment Configuration Navigation](/images/telr/01-telr-payment-gateway-configuration-page.webp)

## General & Credential Settings

![Telr Payment Gateway General Settings](/images/telr/04-telr-payment-gateway-setting-page.webp)

| Field | Description |
| :--- | :--- |
| **Enabled** | Set to **Yes** to activate the Telr payment method for the selected website scope. |
| **Title** | Payment method title displayed to customers on checkout (default: `Webkul Telr Payment`). |
| **Sandbox Mode** | Switch between **Yes** (Test/Sandbox) and **No** (Live) transaction processing. |
| **Telr IFrame Mode** | Set to **Yes** to render Telr's card form inside an iframe on checkout, or **No** for Hosted Payment Page redirect. |
| **Telr Store ID** | Required numeric Store ID from your Telr Merchant Dashboard. |
| **Telr Authentication Key** | Required Payment Page V2 Authentication Key from your Telr Merchant Dashboard (stored encrypted). |
| **Remote Authentication Key** | Required Remote API Authentication Key from Telr (needed for online refunds, capture, and void via Magento Admin). |
| **New Order Status** | Default order status assigned after payment (e.g., `Pending`). |
| **Transaction Description** | Required description displayed to customers on the Telr Hosted Payment Page. |

## Country, Currency & Order Total Restrictions

![Allowed Country Settings](/images/telr/05-telr-payment-gateway-allowed-country-setting-page.webp)

* **Payment from Applicable Countries**: Choose **All Allowed Countries** or **Specific Countries**.
* **Payment from Specific Countries**: Select the specific countries where Telr Payment is available.
* **Allowed Currencies**: Select the supported currencies accepted by this payment method.

![Minimum and Maximum Order Amount Settings](/images/telr/06-telr-payment-gateway-maximum-minimum-setting.webp)

* **Minimum Order Amount**: Minimum order total required to display Telr Payment at checkout (must be less than or equal to Maximum Order Amount).
* **Maximum Order Amount**: Maximum order total allowed for Telr Payment (leave empty for no upper limit).
* **Select Language**: Choose **English** (`en`) or **Arabic** (`ar`) for the Telr payment interface.
* **Select Transaction Type**: Choose **Sale** or **Auth**.
* **Enable Vault**: Enable or disable saved cards for logged-in customers.
* **Debug Mode**: Enable detailed logging to `var/log/wktelrpayment.log` (API keys are automatically masked).
