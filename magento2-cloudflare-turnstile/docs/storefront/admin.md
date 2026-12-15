# Admin login and password recovery

The module can protect the Magento Admin sign-in page and the Admin **Forgot your password?** page. Both use the same Cloudflare keys as the storefront.

## Before you turn it on

1. Add the Admin hostname to the widget in Cloudflare. If Admin runs on its own domain, add that domain too.
2. Run **Test Keys** under **API Settings**. Both checks must pass. See [Activation](/activation.md).
3. Keep your current Admin session open until you have signed in again in a second browser.

## Turn it on

1. At **Default Config**, open **Stores → Configuration → Security → Google reCAPTCHA Admin Panel**.
2. Expand **Admin Panel**.
3. Choose **Cloudflare Turnstile** for **Enable for Login**.
4. Choose **Cloudflare Turnstile** for **Enable for Forgot Password** if you want to protect it too.
5. Click **Save Config**.

![Google reCAPTCHA Admin Panel with Cloudflare Turnstile selected](/images/admin-recaptcha-admin-panel.webp)

## What Admin users see

The widget appears above **Sign in**. Admin users complete it the same way as shoppers.

![Magento Admin sign-in page with the Cloudflare widget](/images/admin-login.webp)

The password recovery page shows the widget above **Retrieve Password**.

![Magento Admin Forgot your password page with the widget](/images/admin-forgot-password.webp)

You can change the theme, size, language, label and error message for these two pages. Use **Per-Form Overrides → Admin Login** and **Admin Forgot Password**. See [Design & Overrides](/configuration/design.md).

::: warning If you are locked out
If the widget cannot load on the Admin hostname, sign-in fails. Ask your developer or hosting provider to turn off the Admin CAPTCHA from the server.

Fix the hostname in Cloudflare, then turn it on again.
:::
