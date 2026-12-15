# Checkout rules

1. Open **Stores → Configuration → Security → Google reCAPTCHA Storefront → Storefront**.
2. Select **Cloudflare Turnstile** for **Enable for Checkout/Placing Order**.
3. Expand **Checkout Rules** at the end of the group. Set **Apply Checkout CAPTCHA for Guests** and **Apply Checkout CAPTCHA for Logged-in Customers**.
4. Save the configuration and refresh the caches.

| Guests | Logged-in customers | Who is checked at place order |
| --- | --- | --- |
| No | No | Everyone (the default) |
| Yes | No | Guests only |
| No | Yes | Signed-in customers only |
| Yes | Yes | Everyone |

Only one **Yes** limits the check to one group. To stop checking everyone, change the provider for **Checkout/Placing Order**. [Conditional Rules](/configuration/rules.md) can still exempt signed-in customers or customer groups.

## What the shopper sees

The widget appears inside the selected payment method, above **Place Order**. If the check fails, the order is not placed and checkout shows the error message for **Checkout / Place Order**.

![Luma checkout payment step with the widget above Place Order](/images/luma-checkout-place-order.webp)

::: tip Testing a guest purchase
Keep Magento guest checkout allowed to place an order as a guest. These switches only decide who gets the place-order check.
:::

## Multi-address checkout (Luma)

Two separate selections cover multi-address checkout:

| Selection | Page with the widget |
| --- | --- |
| Enable for Multi-address Checkout Create Shipping Address | **Create Shipping Address**, opened with **Enter a New Address** |
| Enable for Multi-address Checkout Place Order | **Review Order**, above **Place Order** |

![Luma multi-address Review Order page with the widget](/images/luma-multishipping-place-order.webp)

The **Select Shipping Method**, **Billing Information** and **Edit Shipping Address** pages do not show a widget. Hyvä does not include multi-address checkout.

## Related actions

- **Coupon Codes** protects applying a discount separately from placing the order.
- **Customer Login** covers sign-in when checkout uses Magento's login form.
- **Pay for Order** has its own selection.
- Test each payment method you use with its sandbox. A successful coupon check does not test the payment form.
