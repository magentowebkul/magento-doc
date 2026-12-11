# Media Storage & Store URLs

After saving your keys and bucket details in **Hetzner Object Storage**, tell Magento to start saving media to **Hetzner Object Storage** and update your Store URLs so shoppers see images directly from your cloud bucket.

---

## 1. Switch Magento Media Storage to Hetzner

1. Open **Stores > Configuration > Advanced > System** in Magento Admin.
2. Expand **Storage Configuration for Media**.
3. Change **Media Storage** to **Hetzner Object Storage**.

![Magento System Storage Configuration for Media set to Hetzner Object Storage](/images/admin_media_storage.webp)

4. If your store already has product images stored on your main website server and you are moving them to the cloud for the first time:
   * Ask your server administrator to run the bulk export command (see [Bulk Sync & Background Tasks](/cli/commands-and-queues.html)), **or** click **Synchronize** for smaller catalogs.
5. Click **Save Config**.

::: tip Already Uploaded Your Media Separately?
If your server team already copied all existing photos directly into your Hetzner bucket, set **Re-Synchronize Media Storage Without Uploading Media To Bucket = Yes** under **Hetzner Object Storage > General Settings** first, then run the sync step. Magento switches to cloud mode right away without uploading files twice.
:::

---

## 2. Update Your Storefront File Addresses (Base URLs)

So shoppers' browsers load images and files straight from Hetzner instead of your main website server:

1. Go to **Stores > Configuration > General > Web**.
2. Expand **Base URLs** (and **Base URLs (Secure)** if you maintain separate secure HTTPS URLs).
3. Update these web addresses (always ending with a trailing `/`):
   * **Base URL for User Media Files:** Enter your media bucket web address, for example `https://magento-media.fsn1.your-objectstorage.com/`.
   * **Base URL for Static View Files:** If you enabled **Static View Files Settings**, enter your static bucket web address (for example `https://magento-static.fsn1.your-objectstorage.com/`) or your Fastly CDN address if connected.

![Magento General Web Base URLs pointing to Hetzner Object Storage buckets](/images/admin_base_urls.webp)

4. Click **Save Config**, then clear your cache under **System > Tools > Cache Management**.

---

## 3. How Your Folders Are Organized in the Bucket

Once products are saved or bulk-synced, your Hetzner bucket mirrors Magento's standard media folder layout (`catalog`, `downloadable`, `theme`, `wysiwyg`), keeping all store files neatly separated inside the cloud.
