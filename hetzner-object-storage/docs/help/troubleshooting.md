# Troubleshooting

Simple, plain-English checks for the most common questions when setting up **Magento 2 Hetzner Object Storage**.

---

## 1. A New Product Photo Isn't Visible on the Storefront

### What You See
You uploaded a product image in Admin and clicked **Save**, but the storefront shows Magento's placeholder icon or a broken image.

### Quick Checks
1. Open **Hetzner Object Storage > Configuration Settings > General Settings** and make sure **Allow files to save on Hetzner Object Storage** is set to **Yes**.
2. Open **Stores > Configuration > Advanced > System > Storage Configuration for Media** and confirm **Media Storage** is set to **Hetzner Object Storage**.
3. Open **Stores > Configuration > General > Web > Base URLs** and confirm **Base URL for User Media Files** matches your bucket address and ends with a `/` (for example, `https://my-bucket.fsn1.your-objectstorage.com/`).
4. Check your bucket privacy policy—make sure your media bucket allows website visitors to view public images.
5. Clear your cache under **System > Tools > Cache Management** (click **Flush Magento Cache**).

---

## 2. Clicking "Check" or "Save Config" Shows an Error

### What You See
Saving settings or clicking **Check Bucket Availability** shows a connection or access error.

### Quick Checks
1. Check your **Access Key ID**, **Secret Key**, and **Bucket Name** for extra spaces or typos.
2. Make sure the bucket already exists inside your Hetzner Object Storage dashboard before saving its name in Magento.
3. Verify that **Region** (`fsn1`, `nbg1`, or `hel1`) matches where your bucket was created.
4. For standard Hetzner Object Storage:
   * Leave **Custom S3 Endpoint (Optional)** empty.
   * Keep **Use Path-Style Endpoint** set to **No**.
5. If your hosting team connects through a custom S3-compatible proxy or storage URL, enter its full web address in **Custom S3 Endpoint (Optional)** and adjust **Use Path-Style Endpoint** accordingly.

---

## 3. "Media To Hetzner Object Storage" Bulk Action Didn't Upload Yet

### What You See
You selected products in **Catalog > Products**, clicked **Actions > Media To Hetzner Object Storage**, and waited—but the images do not appear in your bucket yet.

### What to Do
Bulk product syncs run quietly in the background so Admin doesn't slow down, which requires Magento's background runner to be active on your server:

* Ask your server administrator to confirm Magento Cron is running, or start the background workers directly:
  ```bash:no-line-numbers
  php bin/magento queue:consumers:start hetzner.export.media &
  php bin/magento queue:consumers:start hetzner.export.folder &
  php bin/magento queue:consumers:start hetzner.export.static &
  ```
  <ExplainCode explanation="Starts Magento's background upload workers so waiting product images and bulk exports begin processing right away." />

---

## 4. Fonts or Page Layout Look Broken After Turning On Static Files

### What You See
Page fonts or styling appear missing after enabling **Static View Files Settings**.

### Quick Checks
1. Click **Save Config** under **Hetzner Object Storage > Configuration Settings** so Magento refreshes browser sharing rules on your Hetzner bucket.
2. Confirm your **Static View Files Settings > Bucket Name** is already created and publicly readable.
3. Ask your server team to re-publish static files (`setup:static-content:deploy -f` followed by `exportonHetzner:static-content`) and verify **Stores > Configuration > General > Web > Base URLs > Base URL for Static View Files** matches your static bucket URL.
