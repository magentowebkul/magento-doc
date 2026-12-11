# Module Configuration

Open **Hetzner Object Storage > Configuration Settings** from the left Admin sidebar (or go to **Stores > Configuration > Webkul > Hetzner Object Storage**).

---

## 1. General Settings

Expand **General Settings** to connect your Hetzner Object Storage account and choose which bucket stores your files:

![Hetzner Object Storage General Settings](/images/admin_general_settings.webp)

![Bucket check and Re-Synchronize options](/images/admin_bucket_check.webp)

### Field Guide in Plain English

| Setting | What to Choose / Enter |
| --- | --- |
| **Allow files to save on Hetzner Object Storage** | Select **Yes** to turn cloud storage on, or **No** to pause it. |
| **Access Key ID** | Paste the Access Key from your Hetzner Object Storage account. Magento encrypts this automatically. |
| **Secret Key** | Paste the Secret Key from your Hetzner Object Storage account. This is also stored encrypted. |
| **Bucket Name** | Enter the exact bucket name holding your store media files (for example, `magento-media`). |
| **Region** | Pick the European datacenter where you created your bucket: **Falkenstein, Germany (`fsn1`)**, **Nuremberg, Germany (`nbg1`)**, or **Helsinki, Finland (`hel1`)**. |
| **Custom S3 Endpoint (Optional)** | Leave this blank for standard Hetzner Object Storage—the web address is built automatically from your Region. Only enter a web address if your hosting team connects through a custom S3-compatible proxy or storage URL. |
| **Use Path-Style Endpoint** | Keep **No** for standard Hetzner Object Storage. Only select **Yes** if a custom storage provider requires the bucket name in the URL path instead of the subdomain. |
| **Check Bucket Availability** | Click **Check** after entering your details to confirm Magento can connect to your bucket. |
| **Re-Synchronize Media Storage Without Uploading Media To Bucket** | Leave as **No** during everyday use. Select **Yes** only if your server team **already copied** your existing media files straight into your bucket and you simply want Magento to switch to cloud storage without uploading duplicates. |

::: tip What Happens When You Click Save Config?
1. Magento verifies your keys and saves them securely.
2. On standard Hetzner buckets, the extension automatically sets sharing permissions so images, icons, and fonts load cleanly across your storefront without browser errors.
3. Next, connect Magento's Media Storage and Store URLs in [Media Storage & Store URLs](/admin/media-storage.html).
:::

---

## 2. Cache Settings

Expand **Cache Settings** to choose how long customers' web browsers remember store files before checking for newer versions:

![Hetzner Object Storage Cache Settings table](/images/admin_cache_settings.webp)

Each row under **Cache Control** sets a **max-age** timer (in seconds) per file type:

* Pre-filled file types: `js`, `css`, `html`, `woff2`, `png`, `gif`, `jpg`, `jpeg`, `webp`, and `other`.
* Default timer: **`86400` seconds** (24 hours).

Click **Add New** to add another file extension, adjust any number, or click the trash icon under **Action** to remove a row.

---

## 3. Additional Settings

* **Fastly Configurations:** Optional CDN setup guide in [Design Assets & Fastly CDN](/admin/static-and-cdn.html).
* **Static View Files Settings:** Optional second bucket for storefront design assets—see [Design Assets & Fastly CDN](/admin/static-and-cdn.html).
