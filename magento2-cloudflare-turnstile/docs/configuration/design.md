# Widget design and per-form overrides

Open **Stores → Configuration → Webkul → CloudFlare Turnstile** and choose the scope to change.

## 1. Set the defaults under General

![General settings for the module and widget](/images/admin-general.webp)

| Field | Choices and effect |
| --- | --- |
| Enable Module | Turns on the module forms, the menu and the widget design. Native forms follow their own selections. |
| Strict action verification | **No** by default. **Yes** rejects any response that has no action. |
| Verify Hostname | **Yes** by default. Rejects a response from a hostname the store does not use. |
| Additional Allowed Hostnames | Extra hostnames, one per line or separated by commas. Add them in Cloudflare too. |
| Turnstile Theme | **Auto** follows the browser. **Light** or **Dark** fixes it. |
| Appearance Mode | **Always** shows the widget. **Execute** shows it while it runs. **Interaction Only** shows it only when the visitor must respond. |
| Widget Size | **Normal**, or **Compact** for narrow forms. |
| Language | **auto**, or a code such as `fr` or `de`. |
| Disable Submit Button Until CAPTCHA Passes | **No** by default. **Yes** keeps the button disabled until the check passes. |
| Load Mode | **Auto**, **Explicit** or **Lazy**. For **Lazy**, set **Lazy-load Delay (ms)** above zero. |

The Cloudflare widget mode also changes what visitors see. An **Invisible** widget stays invisible whatever theme you choose.

## 2. Style the wrapper in Design Studio

Under **Design Studio**, choose left, center or right alignment. Set the margins, padding, background, border, radius and shadow. Add **Custom Label Text** above the widget and **Helper Text** below it, each with its own color.

![Design Studio wrapper, label and helper text settings](/images/admin-design-studio.webp)

These settings style the box around the widget, not the Cloudflare widget itself.

## 3. Change one form

Each form has its own group under **Per-Form Overrides**. Admin Login and Admin Forgot Password have their own groups too.

1. Expand **Per-Form Overrides → Customer Login**.
2. Change **Size Override** to **Compact**. Leave **Theme Override** at **Use Global** to keep the default.
3. Optionally set a language, a label and helper text.
4. In **Error Message Override**, enter the message shoppers see when the check fails. Example: "Verification expired. Please try again."
5. Save, refresh caches and compare login with another form. Choose **Use Global** or clear a field to go back to the default.

![Per-Form Overrides for Customer Login](/images/admin-per-form-overrides.webp)

### Which error message is shown

1. **Error Message Override** for the form, if set.
2. Otherwise, Magento's **Validation Failure Message** under **Google reCAPTCHA Storefront → reCAPTCHA Failure Messages**.

This applies to every protected form, including Order Tracking and checkout.

![Luma Customer Login showing the per-form error message](/images/luma-login-error.webp)

These settings change only how a form looks and what it says. [Select a provider](/configuration/forms.md) to protect the form.
