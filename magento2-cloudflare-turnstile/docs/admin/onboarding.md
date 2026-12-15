# Onboarding Wizard

The onboarding wizard helps you connect Cloudflare Turnstile in three quick steps right after activation.

---

## Accessing the Onboarding Wizard

- After installation, when the Cloudflare keys are not saved yet, Magento opens the wizard automatically when you visit the Admin Panel.
- You can open it at any time from **Cloudflare Turnstile > Onboarding** in the Admin sidebar.

![Cloudflare Turnstile Admin Menu](/images/admin-menu.webp)

---

## Onboarding Steps

### 1. Site Key
- Enter the **Cloudflare Site Key** from your Cloudflare Turnstile dashboard.
- Click **Next**.

![Onboarding Site Key](/images/admin-onboarding-site-key.webp)

---

### 2. Secret Key
- Enter the **Cloudflare Secret Key** of the same widget. The key is encrypted when saved.
- Click **Next**, or **Back** to change the site key.

![Onboarding Secret Key](/images/admin-onboarding-secret-key.webp)

---

### 3. Enable Forms
- Keep **Enable core forms (Login, Register, Contact)** selected to protect these forms right away.
- Click **Save & Finish**.

![Onboarding Enable Forms](/images/admin-onboarding-finish.webp)

When you click **Save & Finish**:
- The keys are saved and applied immediately.
- If the module license is verified, **Enable Module** is set to **Yes**.
- If the box is selected, **Cloudflare Turnstile** is chosen for Customer Login, Create New Customer Account and Contact Us.
- The wizard does not open automatically again.

---

## Dismissing the Wizard

Click **Dismiss** to close the wizard without saving keys. You can add them later in [Module Configuration](/admin/configuration.md).

::: tip Onboarding Note
If the license is not verified yet, the keys are saved but the module is not enabled. Verify the license under **Webkul > Module License**, see [Activation](/activation.md), then set **Enable Module** to **Yes**.
:::
