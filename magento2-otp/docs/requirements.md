# Requirements

Verify that your server environment and Magento installation meet the requirements below before installing **Magento 2 One Time Password (OTP)** (`5.0.5`).

---

## Compatibility Matrix

| Component | Requirement / Notes |
|---|---|
| **Adobe Commerce / Magento Open Source** | Magento `2.4.x` (verified on `2.4.9`) |
| **PHP** | PHP `8.1`, `8.2`, `8.3`, `8.4`, or `8.5` with `curl` and `json` extensions |
| **Webkul Base Module** | `Webkul_Base` (`4.0.x`) required for license activation and Admin tab styling |
| **Twilio PHP SDK** | `twilio/sdk: ^8.5` via Composer (required by `Webkul/Otp/composer.json`) |
| **Mail Transport** | Working SMTP or `sendmail` configuration in Magento when using **Email**, **Both**, **WhatsApp & Email**, or **Send OTP Email In Failure** |
| **Twilio Account** *(Optional — SMS)* | Live Twilio **Account SID**, **Auth Token**, and an E.164 **SMS-capable Sender Number** (only needed when **Send Otp Via** is **Mobile (SMS)** or **Mobile (SMS) & Email**) |
| **Meta WhatsApp Business Account** *(Optional — WhatsApp)* | Meta App with WhatsApp product, **Phone Number ID**, **Access Token**, and an approved `AUTHENTICATION` template (only needed when **Send Otp Via** is **WhatsApp** or **WhatsApp & Email** with **Developer Test Mode** disabled) |

---

## Module Dependencies

`Webkul_Otp` declares the following module sequence in `etc/module.xml`:

* `Webkul_Base`
* `Magento_Customer`
* `Magento_Paypal`
* `Magento_Checkout`
