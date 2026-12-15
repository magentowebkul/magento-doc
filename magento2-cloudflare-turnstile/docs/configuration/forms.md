# Select protected forms

Magento lists Cloudflare Turnstile next to its other CAPTCHA types. The menu still says **Google reCAPTCHA**, even when you choose Cloudflare.

## Storefront forms

1. Open **Stores → Configuration → Security → Google reCAPTCHA Storefront**.
2. Choose the website to configure, or use **Default Config**.
3. Expand **Storefront**. Find **Enable for Customer Login**, clear **Use system value** if needed and choose **Cloudflare Turnstile**.
4. Repeat for each form you want to protect.
5. Click **Save Config**, refresh the caches and test in a private window.

![Google reCAPTCHA Storefront with Cloudflare Turnstile selected for each form](/images/admin-recaptcha-storefront.webp)

| Area | Selections |
| --- | --- |
| Accounts | Customer Login, Forgot Password, Create New Customer Account, Edit Customer Account, Resend Confirmation Email |
| Engagement | Contact Us, Newsletter Subscription, Product Review, Send To Friend, Wishlist Sharing |
| Cart and payment | Coupon Codes, Checkout/Placing Order, PayPal PayflowPro and Braintree when installed |
| Module forms | Pay for Order, Order Tracking, Multi-address Checkout Create Shipping Address, Multi-address Checkout Place Order |

The four module forms appear only while **Enable Module** is **Yes**. They offer **No** and **Cloudflare Turnstile**. **Checkout Rules** sits at the end of the same group. See [Checkout Rules](/configuration/checkout.md).

To see what each form looks like for shoppers, open [Luma Forms](/storefront/luma.md) or [Hyvä Theme](/storefront/hyva.md).

### Notes on specific forms

- **Coupon Codes.** Magento checks the response on the server before it applies a coupon from the cart page. Removing a coupon is never blocked.
- **Multi-address Checkout.** Luma only. Hyvä has no multi-address checkout.
- **Pay for Order.** Applies to the page that some extensions add for paying an existing order. Magento core does not include this page.

## Error message shown to shoppers

When a check fails, the shopper sees the first message that is set:

1. **Error Message Override** for that form, under **Webkul → CloudFlare Turnstile → Per-Form Overrides**.
2. Magento's **Validation Failure Message** under **Google reCAPTCHA Storefront → reCAPTCHA Failure Messages**.

![reCAPTCHA Failure Messages in Google reCAPTCHA Storefront](/images/admin-recaptcha-failure-messages.webp)

The same order applies at checkout. See [Design & Overrides](/configuration/design.md#_3-change-one-form).

## Admin login and password recovery

Set these under **Google reCAPTCHA Admin Panel**. Follow [Admin Login](/storefront/admin.md) so you do not lock yourself out.

## Turn off or switch providers

1. In both Security sections, change each form back to its previous provider or **No**. Check website-level overrides.
2. Set the four module forms to **No** while they are still visible. Check any [custom forms](/integrations/custom.md).
3. To also hide the module forms and menu, set **Webkul → CloudFlare Turnstile → General → Enable Module** to **No**.
4. Save, refresh caches and test again. Native Magento forms follow their own selections, whatever **Enable Module** is set to.
