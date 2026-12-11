# Telr Credentials & Modes

To connect Magento 2 with Telr, obtain your credentials from the **Telr Merchant Dashboard** under **Integrations > Payment Page V2 > Configuration**:

1. **Telr Store ID** (`telr_store_id`): Your numeric Telr Store ID.
2. **Telr Authentication Key** (`authentication_key`): Payment Page V2 API key used for `order.json` (`create` and `check`).
3. **Remote Authentication Key** (`remote_api_authentication_key`): Remote API key used for `remote.html` (`capture`, `release`/void, and `refund`).

## Sandbox vs. Live Mode

* **Sandbox Mode = Yes**: Sends `ivp_test=1` to Telr for test card transactions. Requires valid Telr Sandbox credentials.
* **Sandbox Mode = No**: Sends `ivp_test=0` for live production payments.

## Transaction Types

* **Sale (`sale`)**: Authorizes and captures the payment immediately.
* **Auth (`auth`)**: Authorizes the funds on the customer's card; capture or void can be performed later from Magento Admin.
