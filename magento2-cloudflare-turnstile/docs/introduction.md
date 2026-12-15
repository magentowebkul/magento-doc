# Introduction

**Magento 2 Cloudflare Turnstile** extension adds Cloudflare Turnstile to Magento as a CAPTCHA type. It protects storefront, checkout and Admin forms from bots and spam, without making real shoppers solve puzzles.

You choose which forms ask Cloudflare to verify a visitor. A shopper may see the check finish on its own, or tick **Verify you are human**. Magento then checks the response on the server before the form goes through. The module works with Luma, and with the Hyvä theme and Hyvä Checkout through its compatibility package (`Webkul_CloudflareTurnstileHyva`).

---

## Key Features

- **Native Magento CAPTCHA type:** Choose **Cloudflare Turnstile** per form in Magento's own **Google reCAPTCHA Storefront** and **Admin Panel** settings. Other forms can keep their current provider.
- **Storefront and Admin forms:** Protect login, registration, forgot password, account edit, Contact Us, newsletter, product review, Send To Friend, wishlist sharing, Admin login and Admin forgot password.
- **Cart and checkout protection:** Protect coupon codes, place order, PayPal PayflowPro, Braintree, Order Tracking, Pay for Order and both multi-address checkout steps.
- **Checkout rules:** Ask only guests, only signed-in customers, or everyone to pass the check at place order.
- **Test Keys and onboarding:** Check both keys with Cloudflare before saving, or set up keys and the first forms in a three-step wizard.
- **Widget design and per-form overrides:** Set theme, size, language, appearance and load mode. Style the wrapper in Design Studio, and change the label, helper text and error message for each form.
- **Conditional rules:** Skip signed-in customers or customer groups, allow or block IPs and countries, require the check after repeated failures, and rate-limit failed checks.
- **Blocked usernames:** Reject listed usernames or email addresses on login, registration, account and password reset.
- **Reports and alerts:** Review passes, failures, forms and IPs, export CSV, and receive email digests or webhook and Slack alerts.
- **Emergency recovery:** Give a locked-out visitor a single-use bypass link from the Admin or the command line.
- **Hyvä support:** Works with Hyvä themes and Hyvä Checkout.
