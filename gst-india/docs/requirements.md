# Requirements

Before installing the **Magento 2 GST India** extension, please ensure your environment meets the system and store requirements listed below.

---

## Store Environment Requirements

* **Magento Setup:** A working installation of Magento 2 / Adobe Commerce (supports versions 2.0.x through 2.4.x, including 2.4.9).
* **PHP Compatibility:** A PHP version compatible with your active Magento 2 setup (supports up to PHP 8.5).
* **Required Module Dependencies:**
  * `Magento_Tax` (`magento/module-tax`)
  * `Webkul_Base` (`webkul/module-base` `^4.0`) for license verification and admin menu integration.
* **Tax & Currency Prerequisites:**
  * Indian States/Union Territories loaded in Magento's directory regions (`IN` country code).
  * Products assigned a valid **Tax Class** (matching Magento's configured `Default Tax Class for Product`) for GST computation.

---

## Hyvä Theme Requirements (Optional)

If your storefront is built using **Hyvä Themes** or **Hyvä Checkout**, you will also need:

* **Hyvä Theme Framework:** Active `Hyva/default` or custom child theme.
* **Hyvä Compat Module Fallback:** `Hyva_CompatModuleFallback` (`hyva-themes/magento2-compat-module-fallback`) installed and enabled.
* **Hyvä Compatibility Package:** `Webkul_GstIndiaHyva` (`webkul/gst-india-hyva`) installed alongside `Webkul_GstIndia`.

---

::: tip Backup Recommendation
Always create a full file and database backup before deploying any extension in a production environment. We recommend deploying and testing in a staging environment first.
:::
