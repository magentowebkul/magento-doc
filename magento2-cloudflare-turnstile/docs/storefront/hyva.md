# Hyvä Theme Support

The **Webkul Cloudflare Turnstile Hyvä** extension adds native compatibility with **Hyvä Themes**. It renders the Cloudflare widget in Hyvä's own templates with lightweight **Alpine.js** and **Tailwind CSS**, and adds it to **Hyvä Checkout**.

---

## Overview

On a Hyvä storefront, the Webkul Cloudflare Turnstile Hyvä module takes over the CAPTCHA templates of the protected forms. It uses the same keys, form selections, design and rules as Luma, so there are no extra settings.

- The widget loads when the form scrolls into view or a field receives focus, which keeps the first page load light.
- If the visitor submits before the check finishes, the form is held and an error message appears.
- The error text follows the same order as Luma: the form's **Error Message Override** first, then Magento's **reCAPTCHA Failure Messages**.

---

## Features on Hyvä Storefront

### 1. Customer Login
- **Login Page and Pop-up**: The widget appears on the login page and in the Hyvä login pop-up.
- **Error Message**: When the check fails, Hyvä shows the error at the top of the page.

![Hyvä Customer Login](/images/hyva-login.webp)

![Hyvä Customer Login Error](/images/hyva-login-error.webp)

---

### 2. Customer Account Forms
- **Create New Customer Account**: The widget appears above the **Create an Account** button.

![Hyvä Create New Customer Account](/images/hyva-register.webp)

- **Forgot Password**: The widget appears on the **Forgot Your Password?** page.

![Hyvä Forgot Password](/images/hyva-forgot-password.webp)

- **Edit Account Information**: The widget protects the account information form in **My Account**.

![Hyvä Edit Account Information](/images/hyva-edit-account.webp)

---

### 3. Contact, Newsletter and Product Review
- **Contact Us**: The widget appears on the contact form.

![Hyvä Contact Us](/images/hyva-contact.webp)

- **Newsletter Subscription**: The widget protects the footer newsletter form.

![Hyvä Newsletter Subscription](/images/hyva-newsletter.webp)

- **Product Review**: The widget appears in the review form on the product page.

![Hyvä Product Review](/images/hyva-product-review.webp)

---

### 4. Cart and Hyvä Checkout
- **Coupon Codes**: The widget protects the discount form on the cart page and in Hyvä Checkout.

![Hyvä Coupon Codes](/images/hyva-coupon.webp)

- **Place Order**: In Hyvä Checkout, the widget appears on the **Review & Payments** step, before **Place Order**.

![Hyvä Checkout](/images/hyva-checkout.webp)

---

### 5. Order Tracking
- **Orders and Returns**: The widget protects the guest order lookup form. When the check fails, an error message is shown.

![Hyvä Order Tracking](/images/hyva-track-order.webp)

![Hyvä Order Tracking Error](/images/hyva-track-order-error.webp)

---

### 6. Other Forms
- **Send To Friend** and **Wishlist Sharing** show the widget on their own pages when those features are on.
- **Pay for Order** shows the widget on the page that some extensions add for paying an existing order, when it is selected.

::: tip Multi-address Checkout
Hyvä does not have multi-address checkout. The two **Multi-address Checkout** settings apply to Luma only.
:::

---

## Installation & Setup for Hyvä

1. Upload both module packages to your server:
   - `app/code/Webkul/CloudflareTurnstile/`
   - `app/code/Webkul/CloudflareTurnstileHyva/`
2. Check that the store has **Hyva_Checkout** and **Hyva_CompatModuleFallback**. The Hyvä module depends on both.
3. Run standard Magento deployment commands:
   - `php bin/magento module:enable Webkul_CloudflareTurnstileHyva`
   - `php bin/magento setup:upgrade`
   - `php bin/magento setup:di:compile`
   - `php bin/magento setup:static-content:deploy -f`
   - `php bin/magento cache:flush`
4. The compatibility module registers with Hyvä's fallback registry and handles the template overrides.

::: tip Custom Hyvä Templates
A custom template must keep Hyvä's reCAPTCHA view model call for the form. Without it the widget does not render and the form is rejected on the server.
:::
