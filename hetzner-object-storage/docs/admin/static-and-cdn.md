# Design Assets & Fastly CDN

Besides storing product photos and digital downloads, you can optionally keep your storefront's design files (layout stylesheets, scripts, icons, and fonts) in a second Hetzner bucket—and connect **Fastly CDN** if you want extra global speed.

---

## 1. Storing Storefront Design Files in Hetzner (Optional)

If your server administrator wants to move storefront design files (`pub/static`) off the main web server as well:

1. Expand **Static View Files Settings** inside **Hetzner Object Storage > Configuration Settings**.

![Static View Files Settings configuration section](/images/admin_static_settings.webp)

2. Fill in the settings:
   * **Enable For Static View files:** Select **Yes**.
   * **Bucket Name:** Enter a **separate** bucket name dedicated to design files (for example, `magento-static`). Keeping media and design files in two separate buckets makes store updates cleaner.
   * **Region:** Select the Hetzner datacenter hosting your static bucket (`fsn1`, `nbg1`, or `hel1`).
   * **Custom S3 Endpoint (Optional):** Leave blank for standard Hetzner Object Storage, or enter a custom storage URL if required by your hosting setup.
3. Click **Save Config**, ask your server team to publish and push static assets to the bucket, and enter your static bucket address under **Stores > Configuration > General > Web > Base URLs > Base URL for Static View Files**.

::: tip Recommended for Most Stores
Most merchants see the biggest benefit simply by storing **media files** (product photos, banners, and downloads) in Hetzner. Leave **Static View Files Settings** set to **No** unless your server team specifically plans to offload theme assets as well.
:::

---

## 2. Connecting Fastly CDN (Optional Global Speed Boost)

**Fastly** is an optional global caching service (CDN) that places copies of your Hetzner bucket files closer to shoppers worldwide for near-instant loading.

Expand **Fastly Configurations** inside **Hetzner Object Storage > Configuration Settings**:

![Fastly Configurations expanded inside Hetzner Object Storage settings](/images/admin_fastly_settings.webp)

### Option A: Create a New Fastly Service Automatically

1. Set **Enable Fastly** to **Yes**.
2. Paste your **Fastly-Key** from your Fastly account.
3. Set **Already Having Fastly Service** to **No**.
4. Enter a friendly **Service Name** (e.g., `my-store-cdn`) and your **Domain Name** (e.g., `cdn.yourstore.com`).
5. Click **Save Config**—Magento creates the Fastly service linked to your bucket and displays the **Base URL** below.

### Option B: Connect an Existing Fastly Service

1. Set **Enable Fastly** to **Yes** and enter your **Fastly-Key**.
2. Set **Already Having Fastly Service** to **Yes**.
3. Enter your **Service ID**, **Service Version** (`1`–`100`), and **Domain Name**.
4. Click **Save Config** to connect your existing Fastly service to your bucket.

### Final Step

Point your custom domain (`cdn.yourstore.com`) in your domain DNS settings to Fastly as shown in your Fastly dashboard, then copy the **Base URL** into **Stores > Configuration > General > Web > Base URLs**. Your store will now serve bucket files right through Fastly!
