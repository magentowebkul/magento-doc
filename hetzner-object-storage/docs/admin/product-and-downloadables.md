# Product & Downloadable Files

Once **Hetzner Object Storage** is active, your team keeps working in Magento Admin exactly the same way as before. Photos, swatches, category banners, and downloadable digital goods are automatically uploaded to your cloud bucket.

---

## 1. Adding or Updating Products Normally

Whenever you upload an image on a product page under **Catalog > Products** and click **Save**:

1. The extension automatically sends the original product image (for example, `camera.jpg`) straight to your media bucket under its standard product folder path (`catalog/product/...`).
2. When shoppers browse categories or open that product page, Magento also makes sure any resized gallery/thumbnail versions are stored in the bucket for fast page loading.
3. Deleting products or removing old product images keeps your cloud storage clean.

---

## 2. Bulk-Sending Existing Product Photos

Need to upload photos for specific products already in your catalog without running server commands?

1. Open **Catalog > Products**.
2. Check the boxes next to the products you want to send to cloud storage.
3. Click the **Actions** menu at the top left of the list and select **Media To Hetzner Object Storage**.

![Catalog Products grid Actions dropdown showing Media To Hetzner Object Storage](/images/admin_product_mass_action.webp)

4. Magento queues those images in the background so your Admin browser stays fast while the files upload.

---

## 3. Categories, CMS Banners, Store Logos & Swatches

Without any extra setup, your cloud bucket also handles:

* **Category Images & Banners** uploaded under **Catalog > Categories**.
* **CMS Page & Block Graphics** added through Magento's image gallery editor.
* **Store Logos & Favicons** uploaded in Design Configuration (website header, favicon, email logo).
* **Color & Pattern Swatches** on configurable products.
* **Customer CAPTCHA Security Images** on forms.

---

## 4. Digital Downloads & Customer File Uploads

If your store sells digital products or lets customers attach artwork to orders:

* **Downloadable Products:** Paid download links and sample previews uploaded under **Catalog > Products** are saved securely in your bucket (`downloadable/`). When shoppers download their purchase, Magento delivers the file directly from cloud storage.
* **Order Custom File Options:** Any custom files uploaded by shoppers during checkout are stored and downloaded cleanly from your bucket.
