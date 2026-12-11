# Requirements

Before setting up **Magento 2 Hetzner Object Storage (`4.0.0`)**, make sure the items below are ready. If a developer or agency handles your hosting, you can share this simple checklist with them.

---

## Quick Checklist

| What You Need | Details | Where to Get It |
| --- | --- | --- |
| **Magento 2 Store** | Magento `2.4.x` (tested on `2.4.9`) | Your existing store |
| **Webkul Base Extension** | Installed together with this extension | Included in your Webkul download package |
| **Hetzner Object Storage Account** | An active bucket, **Access Key ID**, and **Secret Key** | Your Hetzner Cloud Console (Object Storage section) |
| **Cloud Bucket(s)** | One bucket for store media (for example, `magento-media`), plus an optional second bucket for design files (for example, `magento-static`) | Created in your Hetzner Cloud Console |
| **Background Task Runner** | Magento scheduled tasks (Cron / background workers) enabled | Confirmed by your hosting provider or developer |

---

## Preparing Your Cloud Bucket

1. **Create Your Storage Bucket**
   * Log in to your Hetzner Cloud Console and create a bucket for your product images, banners, and downloads (for example, `magento-media`).
   * *(Optional)* Create a second bucket (for example, `magento-static`) if your team also wants to offload storefront theme files (stylesheets, scripts, fonts).
2. **Generate Your Access Keys**
   * Create an **Access Key ID** and **Secret Key** in Hetzner Object Storage and keep them safe—you will paste both into Magento Admin during setup.
3. **Allow Public Viewing for Storefront Photos**
   * Make sure your media bucket allows website visitors to view public images (such as product photos and category banners).
4. **Custom Cloud Endpoints (Optional)**
   * If your agency uses a private storage proxy or custom S3-compatible domain, you can enter it in the **Custom S3 Endpoint (Optional)** field.

::: tip Nothing Extra to Buy or Install
Everything needed to connect Magento to Hetzner Object Storage is included directly inside this extension—no separate cloud SDK packages are required.
:::
