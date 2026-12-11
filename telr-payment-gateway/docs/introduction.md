# Introduction

The **Magento 2 Telr Payment Gateway** extension (`Webkul_TelrPayment`) integrates the Telr Payment Gateway with your Magento 2 storefront, enabling merchants to accept secure online card payments in multiple currencies.

## Key Features

* **Secure Payment Processing**: Process transactions securely via Telr Payment Page V2 (Hosted Redirect or Embedded Iframe mode).
* **Sandbox & Live Modes**: Test end-to-end checkout and callback flows in Sandbox Mode before switching to Live transactions.
* **Transaction Types**: Supports both **Sale** (immediate capture) and **Auth** (authorize first, capture later) transaction types.
* **Online Refunds via Credit Memo**: Refund invoiced amounts directly from the Magento 2 Admin Panel using Telr's Remote API.
* **Order Amount Restrictions**: Configure **Minimum Order Amount** and **Maximum Order Amount** thresholds for Telr payments.
* **Country & Currency Filtering**: Restrict payment availability by specific countries and supported Telr currencies.
* **Vault Saved Cards**: Allow logged-in customers to save cards for faster repeat checkouts and manage them under **My Account > Stored Payment Methods**.
* **Multi-Lingual & RTL Support**: Supports English (`en`) and Arabic (`ar`) payment interfaces, including RTL/LTR store translation via CSV.
* **Debug Logging**: Built-in debug logger (`var/log/wktelrpayment.log`) with automatic credential masking for troubleshooting.
