# Luma storefront forms

This page shows what a shopper sees on each protected form in the Luma theme. Every screenshot uses a live Cloudflare widget. The widget may finish on its own and show **Success!**, or it may ask the visitor to tick **Verify you are human**.

A form shows the widget only when you choose **Cloudflare Turnstile** for it in [Select Forms](/configuration/forms.md).

## How a check works

1. The widget loads with the form and asks Cloudflare to verify the visitor.
2. When the check passes, the widget stores a one-time response in the form.
3. Magento sends that response to Cloudflare when the form is submitted.
4. If Cloudflare rejects it, Magento stops the action and shows an error.

The error text comes from **Error Message Override** for that form under [Per-Form Overrides](/configuration/design.md#_3-change-one-form). When the override is empty, Magento shows its own **reCAPTCHA Failure Messages** text.

## Customer accounts

### Customer Login

The widget sits above **Sign In**. It is the most common first form to protect.

![Luma Customer Login with a completed Cloudflare widget](/images/luma-login.webp)

When the check fails, the shopper stays on the page and sees the error at the top.

![Luma Customer Login showing the CAPTCHA error](/images/luma-login-error.webp)

### Create New Customer Account

![Luma Create New Customer Account with the widget above Create an Account](/images/luma-register.webp)

### Forgot Password

![Luma Forgot Your Password page with the widget](/images/luma-forgot-password.webp)

A rejected check shows the error above the form. No reset email is sent.

![Luma Forgot Your Password page showing the CAPTCHA error](/images/luma-forgot-password-error.webp)

### Edit Account Information

A signed-in customer sees the widget when saving account details.

![Luma Edit Account Information with the widget](/images/luma-edit-account.webp)

## Engagement forms

### Contact Us

![Luma Contact Us form with the widget above Submit](/images/luma-contact.webp)

### Newsletter Subscription

The footer form loads the widget below the email field.

![Luma footer newsletter form with the widget](/images/luma-newsletter.webp)

### Product Review

Open the **Reviews** tab on a product page to see the widget.

![Luma product review form with the widget](/images/luma-product-review.webp)

### Wishlist Sharing

![Luma Wish List Sharing form with the widget](/images/luma-wishlist-share.webp)

### Send To Friend

This form appears only when Magento's **Email to a Friend** feature is turned on.

![Luma Email to a Friend form with the widget](/images/luma-send-to-friend.webp)

## Cart and checkout

### Coupon Codes

Expand **Apply Discount Code** in the cart. The widget appears under the code field. Magento checks the response on the server before it applies the coupon.

![Luma cart discount form with the widget](/images/luma-coupon.webp)

When the check fails, the coupon is not applied and the cart shows the error.

![Luma cart showing the coupon CAPTCHA error](/images/luma-coupon-error.webp)

### Checkout / Placing Order

The widget appears inside the selected payment method, above **Place Order**. [Checkout Rules](/configuration/checkout.md) decide whether guests, signed-in customers or both see it.

![Luma checkout payment step with the widget above Place Order](/images/luma-checkout-place-order.webp)

### Order Tracking

The **Orders and Returns** page uses the module's own widget. Luma checks the response before the form is sent. When the check fails, a **CAPTCHA** pop-up shows the error and the form stays on the page.

![Luma Orders and Returns form with the widget](/images/luma-track-order.webp)

![CAPTCHA pop-up on the Orders and Returns form](/images/luma-track-order-error.webp)

### Multi-address checkout

Multi-address checkout is available in Luma only. Two forms can be protected.

1. **Create Shipping Address.** On **Ship to Multiple Addresses**, click **Enter a New Address**. The widget appears above **Save Address**.

   ![Luma Create Shipping Address page with the widget](/images/luma-multishipping-new-address.webp)

2. **Place Order.** On **Review Order**, the widget appears above **Place Order**.

   ![Luma multi-address Review Order page with the widget above Place Order](/images/luma-multishipping-place-order.webp)

The **Select Shipping Method**, **Billing Information** and **Edit Shipping Address** pages do not have a widget.

## Forms with special handling

| Form | Note |
| --- | --- |
| Pay for Order | Applies to the page that some extensions add for paying an existing order. Magento core does not include this page. |
| PayPal PayflowPro and Braintree | Shown inside the payment method when that integration is installed and selected. |
