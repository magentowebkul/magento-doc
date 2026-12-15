# Requirements

Before installing the **Magento 2 Cloudflare Turnstile** extension, please ensure your environment meets the store and Cloudflare requirements listed below.

---

## Store Environment Requirements

- **Magento Setup:** A working installation of Magento 2 / Adobe Commerce 2.4.x (tested up to 2.4.9).
- **PHP Compatibility:** A PHP version supported by your Magento release (up to PHP 8.5).
- **Webkul Base:** The Webkul Base module, version 4.0 or later.
- **Magento reCAPTCHA Modules:** Magento's built-in reCAPTCHA modules enabled. They are part of a standard Magento installation.
- **Server Access:** Access to your server to install the module, plus working scheduled tasks and email sending for reports and digests.
- **Admin Permissions:** Access to Webkul licensing, system configuration and Turnstile reports.

---

## Cloudflare Requirements

- **Cloudflare Account:** A Cloudflare account with access to **Turnstile**.
- **Turnstile Widget:** A widget with your storefront and Admin hostnames added, and its site key and secret key.
- **Outbound Connection:** Your server must be able to connect to Cloudflare to verify visitors.

---

## Hyvä Theme Requirements (Optional)

If your storefront is built using **Hyvä Themes**, you will also need:

- **Hyvä Theme Framework:** Active Hyvä default or custom child theme.
- **Hyvä Checkout:** Installed and enabled.
- **Hyvä Compat Module Fallback:** Installed and enabled.
- **Hyvä Compatibility Package:** The Webkul Cloudflare Turnstile Hyvä module. See [Hyvä Theme Support](/storefront/hyva.md).
