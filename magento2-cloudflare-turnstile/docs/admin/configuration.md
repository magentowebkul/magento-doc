# Module Configuration

Store administrators can manage Cloudflare keys, widget appearance, conditional rules, blocked usernames, per-form overrides, notifications and emergency recovery from the Magento Admin Panel.

---

## Accessing Configuration Settings

1. Log in to your **Magento Admin Panel**.
2. Navigate to **Stores > Configuration**.
3. Under the **Webkul** tab on the left sidebar, select **CloudFlare Turnstile**.

You can also open it from **Cloudflare Turnstile > Configuration** in the Admin sidebar.

![Admin System Configuration](/images/admin-api-settings.webp)

---

## API Settings

Get the keys from the [Cloudflare dashboard](https://dash.cloudflare.com/): open **Turnstile**, click **Add widget manually**, add your storefront and Admin hostnames, choose **Managed** and click **Create**.

![Cloudflare Turnstile Widgets](/images/widgets.webp)

![Add Widget](/images/add-widget.webp)

### 1. CloudFlare Site Key
* **Type**: Text Field (encrypted)
* **Default**: Empty
* **Description**: The public site key of your Cloudflare Turnstile widget.

### 2. CloudFlare Secret Key
* **Type**: Text Field (encrypted)
* **Default**: Empty
* **Description**: The secret key of the same widget. It is used only on the server and is never shown to visitors.

### 3. Test Keys
* **Type**: Button
* **Description**: Checks the keys typed above, or the saved ones, with Cloudflare. Saving is not needed. Both the secret key check and the test widget must pass.

![Test Keys](/images/admin-test-keys.webp)

---

## General Settings Reference

![General Settings](/images/admin-general.webp)

### 1. Enable Module
* **Options**: `Yes` / `No`
* **Default**: `No`
* **Description**: Enables the module, its Admin menu and the module forms (Order Tracking, Pay for Order and multi-address checkout).

### 2. Strict action verification
* **Options**: `Yes` / `No`
* **Default**: `No`
* **Description**: Rejects tokens without a matching action. Enable it after the full-page cache is flushed.

### 3. Verify Hostname
* **Options**: `Yes` / `No`
* **Default**: `Yes`
* **Description**: Rejects tokens solved on a hostname that is not one of the store's base URLs, the Admin URL or the allowed hostnames below.

### 4. Additional Allowed Hostnames
* **Type**: Text Area
* **Default**: Empty
* **Description**: Extra hostnames, comma or line separated, for example a headless storefront: `shop.example.com`.

### 5. Turnstile Theme
* **Options**: `Light` / `Dark` / `Auto`
* **Default**: `Auto`
* **Description**: Color theme of the widget. **Auto** follows the visitor's browser.

### 6. Appearance Mode
* **Options**: `Always` / `Execute` / `Interaction Only`
* **Default**: `Always`
* **Description**: When the widget is visible. **Interaction Only** shows it only when the visitor must respond.

### 7. Widget Size
* **Options**: `Normal` / `Compact`
* **Default**: `Normal`
* **Description**: Size of the widget. Use **Compact** for narrow forms.

### 8. Language
* **Type**: Text Field
* **Default**: `auto`
* **Description**: `auto` or a language code such as `en`, `fr` or `de`.

### 9. Disable Submit Button Until CAPTCHA Passes
* **Options**: `Yes` / `No`
* **Default**: `No`
* **Description**: Keeps the form's submit button disabled until the check passes.

### 10. Load Mode
* **Options**: `Auto` / `Explicit` / `Lazy`
* **Default**: `Auto`
* **Description**: How the Cloudflare script is loaded. **Lazy** waits for the delay below.

### 11. Lazy-load Delay (ms)
* **Type**: Numeric Digits
* **Default**: `0`
* **Description**: Delay before the widget loads when **Load Mode** is **Lazy**.

---

## Design Studio

![Design Studio](/images/admin-design-studio.webp)

### 1. Wrapper Alignment
* **Options**: `Left` / `Center` / `Right`
* **Default**: `Left`
* **Description**: Position of the widget box in the form.

### 2. Margin Top (px) / Margin Bottom (px) / Padding (px)
* **Type**: Numeric Digits
* **Default**: `8` / `8` / `8`
* **Description**: Space above, below and inside the widget box.

### 3. Background Color / Border Color
* **Type**: Color Code
* **Default**: `#ffffff` / `#e5e7eb`
* **Description**: Colors of the widget box.

### 4. Border Width (px) / Border Radius (px)
* **Type**: Numeric Digits
* **Default**: `1` / `8`
* **Description**: Border thickness and corner rounding of the widget box.

### 5. Box Shadow
* **Options**: `None` / `Subtle` / `Medium` / `Strong`
* **Default**: `None`
* **Description**: Shadow around the widget box.

### 6. Custom Label Text / Label Text Color
* **Type**: Text Field / Color Code
* **Default**: Empty / `#111827`
* **Description**: Text shown above the widget, and its color.

### 7. Helper Text / Helper Text Color
* **Type**: Text Field / Color Code
* **Default**: Empty / `#6b7280`
* **Description**: Text shown below the widget, and its color.

---

## Conditional Rules

![Conditional Rules](/images/admin-conditional-rules.webp)

### 1. Skip for Logged-in Customers
* **Options**: `Yes` / `No`
* **Default**: `No`
* **Description**: Signed-in customers skip the check.

### 2. Skip CAPTCHA for Customer Groups
* **Type**: Multi-select
* **Default**: None selected
* **Description**: Customer groups that skip the check when **Skip for Logged-in Customers** is `Yes`. With none selected, all signed-in customers skip it.

### 3. Require CAPTCHA after N Failures
* **Type**: Numeric Digits
* **Default**: `0`
* **Description**: `0` checks every submission. A higher value asks for the check only after that many failures from one IP on one form.

### 4. Failure Window (minutes)
* **Type**: Numeric Digits
* **Default**: `30`
* **Description**: Time window for counting the failures above.

### 5. IP Whitelist / IP Blacklist
* **Type**: Text Area
* **Default**: Empty
* **Description**: Comma or line separated IPs or CIDR ranges that always skip, or are always rejected.

### 6. Country Whitelist (ISO-2) / Country Blacklist (ISO-2)
* **Type**: Multi-select
* **Default**: None selected
* **Description**: Countries allowed to continue, or always rejected. The country code must reach Magento from your server or CDN.

### 7. Warn-only Mode
* **Options**: `Yes` / `No`
* **Default**: `No`
* **Description**: Logs failed checks but lets the form go through. Use it only for testing.

### 8. Rate Limit Threshold (failures)
* **Type**: Numeric Digits
* **Default**: `10`
* **Description**: Failed checks from one IP, across all forms, before the IP is blocked for the window below. Passed checks are not counted.

### 9. Rate Limit Window (seconds)
* **Type**: Numeric Digits
* **Default**: `300`
* **Description**: Time window for the rate limit.

### 10. Detected Request IPs (for IP Rule Testing)
* **Type**: Information
* **Description**: The IPs Magento sees for your current request. Use one of them in the IP lists.

---

## Blocked Username Settings

![Blocked Username Settings](/images/admin-blocked-usernames.webp)

### 1. Enable Blocked Username Feature
* **Options**: `Yes` / `No`
* **Default**: `No`
* **Description**: Rejects the listed usernames and emails even when the check passes.

### 2. Blocked Usernames
* **Type**: Text Area
* **Default**: Empty
* **Description**: One username or email per line. The comparison ignores case.

### 3. Error Message
* **Type**: Text Field
* **Default**: `Your account access has been restricted. Please contact the …`
* **Description**: Message shown when a blocked username is rejected.

---

## Per-Form Overrides

Each form has its own group: Customer Login, Customer Registration, Customer Forgot Password, Customer Edit, Contact Us, Product Review, Newsletter, Checkout / Place Order, Coupon Code, Pay for Order, Track Order, Multi-address Create Shipping Address, Multi-address Place Order, Send To Friend, Wishlist Sharing, Resend Confirmation Email, PayPal PayflowPro, Braintree, Admin Login and Admin Forgot Password.

![Per-Form Overrides](/images/admin-per-form-overrides.webp)

### 1. Theme Override
* **Options**: `Use Global` / `Light` / `Dark` / `Auto`
* **Default**: `Use Global`
* **Description**: Theme for this form only.

### 2. Size Override
* **Options**: `Use Global` / `Normal` / `Compact`
* **Default**: `Use Global`
* **Description**: Widget size for this form only.

### 3. Language Override
* **Type**: Text Field
* **Default**: Empty (uses the global language)
* **Description**: Language code for this form only.

### 4. Error Message Override
* **Type**: Text Field
* **Default**: Empty
* **Description**: Message shown when the check fails on this form. When empty, Magento's **reCAPTCHA Failure Messages** text is shown.

### 5. Label Text Override / Helper Text Override
* **Type**: Text Field
* **Default**: Empty (uses Design Studio)
* **Description**: Text above and below the widget for this form only.

---

## Notifications

![Notifications](/images/admin-notifications.webp)

### 1. Enable Logging
* **Options**: `Yes` / `No`
* **Default**: `Yes`
* **Description**: Stores each check for **Reports**.

### 2. Log Retention (days)
* **Type**: Numeric Digits
* **Default**: `90`
* **Description**: Older records are removed automatically.

### 3. Enable Email Digest
* **Options**: `Yes` / `No`
* **Default**: `No`
* **Description**: Sends a summary of passes and failures by email.

### 4. Email Digest Cadence
* **Options**: `Daily` / `Weekly` / `Monthly`
* **Default**: `Daily`
* **Description**: How often the digest is sent.

### 5. Digest Recipient Email
* **Type**: Text Field
* **Default**: Empty
* **Description**: Address that receives the digest. Use **Test Email** to check delivery.

### 6. Enable Webhook Alerts
* **Options**: `Yes` / `No`
* **Default**: `No`
* **Description**: Sends an alert when failures pass the threshold.

### 7. Webhook URL / Slack Webhook URL
* **Type**: Text Field
* **Default**: Empty
* **Description**: Where alerts are sent. Use **Test Webhook** to check delivery.

### 8. Auth Headers JSON
* **Type**: Text Area
* **Default**: Empty
* **Description**: Optional sign-in details that your webhook service needs, such as an access token.

### 9. Alert Threshold (failures/hour)
* **Type**: Numeric Digits
* **Default**: `50`
* **Description**: Failures in one hour that trigger an alert.

### 10. Throttle Window (seconds)
* **Type**: Numeric Digits
* **Default**: `3600`
* **Description**: Minimum time between two alerts.

---

## Emergency Recovery / Bypass

![Emergency Recovery](/images/admin-emergency-recovery.webp)

### 1. Recovery Token TTL (minutes)
* **Type**: Numeric Digits
* **Default**: `30`
* **Description**: How long a recovery link stays valid.

### 2. Generate Recovery Link
* **Type**: Button
* **Description**: Creates a single-use bypass link for an IP.

---

## How to Add in Custom Form

![How to add in custom form](/images/admin-custom-form-help.webp)

Shows ready-made snippets that your developer can use to add the widget to your own forms.

---

::: tip Configuration Note
These settings control the widget and its rules. A form shows the widget only after you select **Cloudflare Turnstile** for it in [Select Forms](/configuration/forms.md). For recovery links see [Emergency Recovery](/operations/recovery.md), and for your own forms see [Custom Forms](/integrations/custom.md).
:::
