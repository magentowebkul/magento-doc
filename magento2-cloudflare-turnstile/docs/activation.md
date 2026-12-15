# Activation & Configuration

After installing the extension, you must activate the module license and configure store settings in the Magento Admin panel.

---

## 1. Module License Registration

The Cloudflare Turnstile extension requires license verification via **Webkul Base**:

1. Log in to your Magento Admin Panel.
2. Navigate to **Stores > Configuration > Webkul > Module License**.
3. Locate **Webkul_CloudflareTurnstile** in the module license list.
4. Enter the license key provided in your Webkul account.
5. Click **Save & Verify**.

![Module License](/images/admin-license.webp)

---

## 2. Enable Cloudflare Turnstile Extension

1. Go to **Stores > Configuration > Webkul > CloudFlare Turnstile**.
2. Under **General**, set **Enable Module** to `Yes`.
3. Click **Save Config** to save settings.

![Module Configuration](/images/admin-general.webp)

4. Flush the Magento cache under **System > Cache Management**.

![Flush Cache](/images/flush-cache.webp)

---

::: tip Activation Note
When **Enable Module** is set to `Yes`, the **Cloudflare Turnstile** menu appears in the Admin sidebar. Next, add your Cloudflare keys in [Module Configuration](/admin/configuration.md) and choose the forms to protect in [Select Forms](/configuration/forms.md).
:::
