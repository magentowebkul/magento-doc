# Requirements and prerequisites

Version 5.0.8 was tested on Magento Open Source 2.4.8-p5 with PHP 8.4.28 and the Luma storefront, including an upgrade from 5.0.7-p1. For a different Magento release, edition, or storefront theme, confirm compatibility for your deployment. Use the PHP, database, and search engine versions supported by your Magento release. [Adobe Commerce system requirements](https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/system-requirements)

## Magento modules

The package requires `webkul/module-base:^4.0`. Enable `Webkul_Base` with `Webkul_TwoFactorAuth`. The module also declares dependencies on Magento Customer, Integration, and Customer GraphQL. Configure storefront verification over HTTPS. Remembered-browser cookies require HTTPS.

## Choose the dependencies for your channel

Run the applicable Composer command from the Magento root. Composer checks compatibility with your installed PHP and Magento dependencies.

| Channel | Composer command | What the merchant needs |
| --- | --- | --- |
| Email OTP or email link | No additional SDK | Working transactional email delivery |
| Mobile using the built-in Twilio provider | `composer require 'twilio/sdk:^8.6'` | Twilio account and SMS-capable sender |
| Mobile using a custom SMS provider | Follow the provider's installation instructions | An implementation of the module's SMS provider interface |
| WhatsApp using Twilio | `composer require 'twilio/sdk:^8.6'` | WhatsApp sender and a Twilio content template |
| WhatsApp using Meta Cloud API | No additional SDK | Meta sender, access token and approved authentication template |
| TOTP authenticator | `composer require 'pragmarx/google2fa:>=8.0.1' 'pragmarx/google2fa-qrcode:>=3.0.0'` | A customer authenticator app that supports TOTP |
| Push Notification | `composer require 'minishlink/web-push:^11.0' 'google/auth:1.*'` | Firebase project, service account, HTTPS storefront and browser notification permission |

Continue to the [installation guide](/installation.html).
