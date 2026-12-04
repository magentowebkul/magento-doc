# Hyvä Theme & Hyvä Checkout Support

The **Webkul GstIndia Hyvä** compatibility extension (`Webkul_GstIndiaHyva`) provides native, high-performance integration for **Hyvä Themes** and **Hyvä Checkout**. It replaces legacy Luma Knockout/RequireJS UI logic with lightweight **Alpine.js** state handling, **Tailwind CSS** styling, and **Hyvä Checkout EAV form modifiers**.

---

## Overview

When running a Hyvä storefront alongside `Webkul_GstIndia`, the companion module (`Webkul_GstIndiaHyva`) registers via `Hyva_CompatModuleFallback` (`Hyva\CompatModuleFallback\Model\CompatModuleRegistry`) to take over storefront layout renders cleanly across Cart, Checkout, Customer Address Book, Orders, Invoices, and Print Views.

### Key Hyvä Compatibility Components

* **Shopping Cart GST Summary (`gst.phtml`):** Renders dynamic **GST**, **CGST**, **SGST**, **UTGST**, and **IGST** totals in the Hyvä Cart Summary using Alpine.js `x-if` reactive segments.
* **Hyvä Checkout Tax Segments (`gst-segment.phtml`):** Registers total segments (`gst`, `cgst`, `sgst`, `utgst`, `igst`) inside the Hyvä Checkout **Order Summary** block (`hyva_checkout_index_index.xml`).
* **Hyvä Checkout GSTIN Form Modifier (`WithGstinModifier` & `SaveAddressGstinPlugin`):** Adds **GSTIN** input validation (`minlength: 15`, `maxlength: 15`, `alphanum`) on both shipping and billing address forms in Hyvä Checkout, automatically removes the field when the GST module is disabled, and persists shipping/billing GSTIN values to the quote/order address.
* **Customer Address GSTIN Widget (`widget/gstin.phtml`):** Styles the **GSTIN** input field seamlessly inside **My Account > Address Book** with Tailwind utility classes.
* **Order, Invoice, Credit Memo & Print Renderers:** Displays item-wise **CGST**, **SGST**, **UTGST**, and **IGST** rate and amount columns for standard and bundle products, guarded against duplicate total rows (`DuplicateTotalGuardTrait`).

---

## Features on Hyvä Storefront

### 1. Customer Address Book — GSTIN Field
Inside **My Account > Address Book**, customers can enter or update their 15-character **GSTIN** using the native Tailwind CSS address widget.

![Hyvä Customer Address Book GSTIN](/images/hyva_address_gstin.webp)

---

### 2. Hyvä Shopping Cart Tax Breakdown
On the **Shopping Cart** page, the Tailwind Summary card dynamically displays **Excl. GST** (or **Incl. GST**) alongside the exact **CGST**, **SGST**, **UTGST**, or **IGST** bifurcation amounts.

![Hyvä Shopping Cart GST Breakdown](/images/hyva_cart_gst.webp)

---

### 3. Hyvä Checkout Order Summary & Address Integration
Inside **Hyvä Checkout**, live tax segments update automatically when customers select shipping addresses, shipping methods, or payment methods—showing clear **CGST**, **SGST**, **UTGST**, and **IGST** rows in **Order Summary**.

![Hyvä Checkout GST Summary](/images/hyva_checkout_gst.webp)

---

### 4. Customer Order, Invoice & Print Views
Under **My Account > My Orders > View Order** (as well as Invoice, Credit Memo, and Print layouts), Tailwind CSS tables render product-level **CGST**, **SGST**, **UTGST**, and **IGST** rates and amounts clearly.

![Hyvä Customer Order View GST Breakdown](/images/hyva_order_view.webp)

---

## Installation & Setup for Hyvä

1. Ensure the core module **`Webkul_GstIndia`** is installed and enabled.
2. Upload the Hyvä compatibility package to:
   `app/code/Webkul/GstIndiaHyva/`
   *(or install via Composer using `composer require webkul/gst-india-hyva`)*.
3. Verify `Hyva_CompatModuleFallback` is installed and enabled.
4. Run the deployment commands sequentially:

```bash:no-line-numbers
php bin/magento setup:upgrade
```
<ExplainCode explanation="Registers Webkul_GstIndiaHyva after Webkul_GstIndia and Hyva_CompatModuleFallback." />

```bash:no-line-numbers
php bin/magento setup:di:compile
```
<ExplainCode explanation="Compiles Hyvä Checkout EntityForm modifiers, plugins, ViewModel rewrites, and DuplicateTotalGuard blocks." />

```bash:no-line-numbers
php bin/magento cache:flush
```
<ExplainCode explanation="Flushes layout, block HTML, and config caches so Hyvä templates take effect immediately." />

5. If using a custom Hyvä child theme, rebuild your theme's Tailwind CSS stylesheet so utility classes from `Webkul_GstIndiaHyva/view/frontend/tailwind/` are compiled into `styles.css`.

::: tip Compatibility Note
Compatible with **Hyvä Theme** and **Hyvä Checkout**, supporting Magento 2.4.x environments.
:::
