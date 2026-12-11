# Troubleshooting

## Payment Method Not Appearing on Checkout

* Verify **Enabled** = `Yes` under **Stores > Configuration > Sales > Payment Methods > Webkul Telr Payments**.
* Check **Allowed Currencies** includes your storefront's active currency.
* Verify **Minimum Order Amount** is less than or equal to **Maximum Order Amount**, and your cart total falls within the configured range.
* Check **Payment from Applicable Countries** / **Specific Countries** matches the customer's billing/shipping country.

## Blank Space Instead of Card Form (Iframe Mode)

* If **Telr IFrame Mode** = `Yes` shows an empty box, verify **Telr Store ID** is valid and your domain is allowed in Telr Payment Page V2 settings.
* Check browser DevTools **Console** for any CSP or `token_frame.html` errors.

## Online Refunds Failing

* Verify **Remote Authentication Key** is configured in Admin.
* Confirm Remote API access is enabled for your store in the Telr Merchant Dashboard.

## Enabling Debug Logs

Set **Debug Mode** = `Yes` in Admin Configuration, flush config cache, and inspect `var/log/wktelrpayment.log` for `create`, `check`, `capture`, `void`, `refund`, and `PaymentIvpCallback` logs. *(Sensitive keys such as `ivp_authkey` and `api_authkey` are masked as `***`.)*
