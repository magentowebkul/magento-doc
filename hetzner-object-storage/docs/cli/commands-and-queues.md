# Bulk Sync & Background Tasks

When you first turn on **Magento 2 Hetzner Object Storage** on a live store—or when your team updates theme design assets—you can move large numbers of existing files in one batch rather than saving products individually.

::: tip Note for Store Owners
Day-to-day image and download uploads happen automatically inside Magento Admin. The terminal commands below are mainly for your **initial catalog migration** or **theme updates**—just copy and share them with your server administrator.
:::

---

## 1. Moving All Existing Store Media (`exportonHetzner:media`)

If your store already has product images, category banners, and CMS uploads stored locally, ask your server team to run this from the store's main folder:

### Move Everything at Once

```bash:no-line-numbers
php bin/magento exportonHetzner:media
```
<ExplainCode explanation="Scans your store's media folder, uploads files to your Hetzner bucket with a live progress bar, and switches Magento to cloud media mode." />

### Move Only a Specific Folder (Optional)

```bash:no-line-numbers
php bin/magento exportonHetzner:media --folder=catalog/product
```
<ExplainCode explanation="Uploads only product images instead of scanning every folder in pub/media." />

### Queue Large Uploads in the Background (`--isqueue=1`)

```bash:no-line-numbers
php bin/magento exportonHetzner:media --isqueue=1
```
<ExplainCode explanation="Queues upload jobs in the background so large catalogs can sync without blocking the terminal window." />

::: tip Skipping Re-Upload When Files Are Already in Hetzner
If your server team already copied your media files into the bucket directly, set **Re-Synchronize Media Storage Without Uploading Media To Bucket = Yes** under **Hetzner Object Storage > Configuration Settings** before running `php bin/magento exportonHetzner:media`. Magento updates its storage mode without uploading duplicate copies.
:::

---

## 2. Moving Design Assets (`exportonHetzner:static-content`)

Only needed if you enabled **Static View Files Settings** (your optional second bucket for stylesheets, scripts, and theme assets):

```bash:no-line-numbers
php bin/magento setup:static-content:deploy -f
php bin/magento exportonHetzner:static-content
```
<ExplainCode explanation="Builds your theme's stylesheets and scripts and queues them for upload to your static bucket." />

---

## 3. How Background Tasks Keep Admin Fast

Bulk actions—such as choosing products in **Catalog > Products** and clicking **Actions > Media To Hetzner Object Storage**—run quietly in the background so your Admin browser never freezes:

| Background Task | When It Runs |
| --- | --- |
| **Product Image Sync** (`hetzner.export.media`) | Selecting products in **Catalog > Products** and clicking **Actions > Media To Hetzner Object Storage** |
| **Folder Bulk Sync** (`hetzner.export.folder`) | Running bulk media export with background queuing (`--isqueue=1`) |
| **Design File Sync** (`hetzner.export.static`) | Publishing theme design assets to your static bucket (`exportonHetzner:static-content`) |

On live stores, Magento's scheduled background runner (Cron) processes these tasks automatically. If queued items seem paused, ask your server administrator to start the workers directly:

```bash:no-line-numbers
php bin/magento queue:consumers:start hetzner.export.media &
php bin/magento queue:consumers:start hetzner.export.folder &
php bin/magento queue:consumers:start hetzner.export.static &
```
<ExplainCode explanation="Starts Magento's background upload workers so waiting product, folder, or design file exports finish right away." />
